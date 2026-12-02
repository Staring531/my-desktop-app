import { Inject, Injectable } from '@nestjs/common';
import { Temporal } from '@js-temporal/polyfill';
import type { Pool, PoolClient } from '../db/types';
import { DATABASE_POOL } from '../db/pool-token';
import { displayName } from '../identity/display-name';
import { formatOperationLog } from '../results/log';
import { httpStatus, resultBody, type ResultName } from '../results/results';
import { readPresentedSession } from '../session/cookie';
import { lockOpenSession } from '../session/session.service';
import {
  civilDateOf,
  expandRange,
  loadSnapshot,
  windowBounds,
  type ExpandedOccurrence,
} from '../events/expand';
import { resolveTimeZone } from '../time/civil-time';

type Occurrence = {
  id: string;
  state: 'scheduled' | 'skipped' | 'choice_required';
  visibility: 'public' | 'private';
  title: string;
  location: string;
  description: string;
  displayName: string;
  date: string;
  start?: string;
  end?: string;
  originalStart?: string;
  instants?: [string, string];
};

type CalendarBody =
  | { result: 'ok'; calendar: { id: string; kind: 'personal' }; occurrences: Occurrence[] }
  | { result: ResultName };

type UsernameOccurrence = Occurrence & { username: string; nickname: string | null };

type UsernameCalendarBody =
  | {
      result: 'ok';
      timezone: string;
      owner: boolean;
      calendar: { id: string; kind: 'personal' };
      occurrences: UsernameOccurrence[];
    }
  | { result: ResultName };

@Injectable()
export class CalendarService {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  async read(
    cookieHeader: string | undefined,
    from: string | undefined,
    to: string | undefined,
  ): Promise<{ status: number; body: CalendarBody }> {
    const client = await this.pool.connect();
    try {
      const outcome = await readCalendar(client, cookieHeader, from, to);
      console.info(
        formatOperationLog({
          operation: 'read-calendar',
          result: outcome.body.result,
          ...(outcome.accountId === undefined ? {} : { accountId: outcome.accountId }),
        }),
      );
      return { status: outcome.status, body: outcome.body };
    } finally {
      client.release();
    }
  }

  async readByUsername(
    cookieHeader: string | undefined,
    username: string,
    from: string | undefined,
    to: string | undefined,
  ): Promise<{ status: number; body: UsernameCalendarBody }> {
    const client = await this.pool.connect();
    try {
      const outcome = await readCalendarByUsername(client, cookieHeader, username, from, to);
      console.info(
        formatOperationLog({
          operation: 'read-calendar-username',
          result: outcome.body.result,
          ...(outcome.accountId === undefined ? {} : { accountId: outcome.accountId }),
          ...(outcome.pathUsername === undefined ? {} : { username: outcome.pathUsername }),
        }),
      );
      return { status: outcome.status, body: outcome.body };
    } finally {
      client.release();
    }
  }
}

async function readCalendar(
  client: PoolClient,
  cookieHeader: string | undefined,
  from: string | undefined,
  to: string | undefined,
): Promise<{ status: number; body: CalendarBody; accountId?: string }> {
  const presented = readPresentedSession(cookieHeader);
  if (presented === undefined) {
    return { status: httpStatus.logged_out, body: resultBody('logged_out') };
  }
  try {
    await client.query('BEGIN');
    const open = await lockOpenSession(client, presented.sessionId, presented.secret);
    if (open === undefined) {
      await client.query('ROLLBACK');
      return { status: httpStatus.logged_out, body: resultBody('logged_out') };
    }
    const start = parseCivilDate(from);
    const end = parseCivilDate(to);
    if (start === undefined || end === undefined) {
      await client.query('ROLLBACK');
      return {
        status: httpStatus.save_rejected,
        body: resultBody('save_rejected'),
        accountId: open.accountId,
      };
    }
    const account = await client.query<{ username: string; nickname: string | null }>(
      'SELECT username, nickname FROM accounts WHERE id = $1',
      [open.accountId],
    );
    const calendar = await client.query<{ id: string }>(
      `SELECT id FROM calendars WHERE owner_account_id = $1 AND kind = 'personal'`,
      [open.accountId],
    );
    const calendarId = calendar.rows[0]?.id;
    const owner = account.rows[0];
    if (calendarId === undefined || owner === undefined) {
      await client.query('COMMIT');
      return { status: httpStatus.ok, body: { result: 'ok' }, accountId: open.accountId };
    }
    const snapshot = await loadSnapshot(client, open.accountId);
    await client.query('COMMIT');
    const name = displayName(owner);
    return {
      status: httpStatus.ok,
      accountId: open.accountId,
      body: {
        result: 'ok',
        calendar: { id: calendarId, kind: 'personal' },
        occurrences:
          snapshot === undefined
            ? []
            : expandRange(snapshot, start, end).map((row) => toOccurrence(row, name)),
      },
    };
  } catch {
    await rollbackQuietly(client);
    return { status: httpStatus.operation_failed, body: resultBody('operation_failed') };
  }
}

function toOccurrence(row: ExpandedOccurrence, name: string): Occurrence {
  const base = {
    id: row.id,
    visibility: row.visibility,
    title: row.title,
    location: row.location,
    description: row.description,
    displayName: name,
    date: row.date,
  };
  if (row.state === 'scheduled' && row.start !== undefined && row.end !== undefined) {
    return {
      ...base,
      state: 'scheduled',
      start: row.start,
      end: row.end,
      ...(row.originalStart === undefined ? {} : { originalStart: row.originalStart }),
    };
  }
  if (row.state === 'choice_required' && row.instants !== undefined) {
    return { ...base, state: 'choice_required', instants: row.instants };
  }
  return { ...base, state: 'skipped' };
}

async function readCalendarByUsername(
  client: PoolClient,
  cookieHeader: string | undefined,
  username: string,
  from: string | undefined,
  to: string | undefined,
): Promise<{
  status: number;
  body: UsernameCalendarBody;
  accountId?: string;
  pathUsername?: string;
}> {
  const presented = readPresentedSession(cookieHeader);
  if (presented === undefined) {
    return { status: httpStatus.logged_out, body: resultBody('logged_out') };
  }
  try {
    await client.query('BEGIN');
    const open = await lockOpenSession(client, presented.sessionId, presented.secret);
    if (open === undefined) {
      await client.query('ROLLBACK');
      return { status: httpStatus.logged_out, body: resultBody('logged_out') };
    }
    const start = parseCivilDate(from);
    const end = parseCivilDate(to);
    if (start === undefined || end === undefined) {
      await client.query('ROLLBACK');
      return {
        status: httpStatus.save_rejected,
        body: resultBody('save_rejected'),
        accountId: open.accountId,
        pathUsername: username,
      };
    }
    const pathAccount = await client.query<{
      id: string;
      username: string;
      nickname: string | null;
      timezone: string;
    }>(
      `SELECT id, username, nickname, timezone FROM accounts
       WHERE username = $1 AND verified_at IS NOT NULL`,
      [username],
    );
    const owner = pathAccount.rows[0];
    const calendar =
      owner === undefined
        ? { rows: [] as Array<{ id: string }> }
        : await client.query<{ id: string }>(
            `SELECT id FROM calendars WHERE owner_account_id = $1 AND kind = 'personal'`,
            [owner.id],
          );
    const calendarId = calendar.rows[0]?.id;
    if (owner === undefined || calendarId === undefined) {
      await client.query('COMMIT');
      return {
        status: httpStatus.not_found,
        body: resultBody('not_found'),
        accountId: open.accountId,
        pathUsername: username,
      };
    }
    const snapshot = await loadSnapshot(client, owner.id);
    const viewer = await client.query<{ timezone: string }>(
      'SELECT timezone FROM accounts WHERE id = $1',
      [open.accountId],
    );
    await client.query('COMMIT');
    const viewerZone = viewer.rows[0]?.timezone;
    const isOwner = open.accountId === owner.id;
    if (!isOwner && (viewerZone === undefined || !resolveTimeZone(viewerZone))) {
      return {
        status: httpStatus.save_rejected,
        body: resultBody('save_rejected'),
        accountId: open.accountId,
        pathUsername: username,
      };
    }
    const name = displayName(owner);
    const timezone = isOwner ? (snapshot?.timeZone ?? owner.timezone) : viewerZone;
    if (timezone === undefined) {
      return {
        status: httpStatus.save_rejected,
        body: resultBody('save_rejected'),
        accountId: open.accountId,
        pathUsername: username,
      };
    }
    const occurrences =
      snapshot === undefined
        ? []
        : isOwner
          ? expandRange(snapshot, start, end).map((row) =>
              withOwnerIdentity(toOccurrence(row, name), owner),
            )
          : visitorOccurrences(snapshot, start, end, timezone, owner, name);
    return {
      status: httpStatus.ok,
      accountId: open.accountId,
      pathUsername: username,
      body: {
        result: 'ok',
        timezone,
        owner: isOwner,
        calendar: { id: calendarId, kind: 'personal' },
        occurrences,
      },
    };
  } catch {
    await rollbackQuietly(client);
    return { status: httpStatus.operation_failed, body: resultBody('operation_failed') };
  }
}

function withOwnerIdentity(
  occurrence: Occurrence,
  owner: { username: string; nickname: string | null },
): UsernameOccurrence {
  return { ...occurrence, username: owner.username, nickname: owner.nickname };
}

function visitorOccurrences(
  snapshot: NonNullable<Awaited<ReturnType<typeof loadSnapshot>>>,
  from: string,
  to: string,
  viewerZone: string,
  owner: { username: string; nickname: string | null },
  name: string,
): UsernameOccurrence[] {
  const bounds = windowBounds(viewerZone, from, to);
  const hits = new Map<string, UsernameOccurrence>();
  for (const row of snapshot.none) {
    if (row.visibility !== 'public' || !overlapsWindow(row.start, row.end, bounds)) {
      continue;
    }
    hits.set(
      row.id,
      visitorOccurrence(
        {
          id: row.id,
          state: 'scheduled',
          visibility: 'public',
          title: row.title,
          location: row.location,
          description: row.description,
          date: civilDateOf(row.start, viewerZone),
          start: row.start,
          end: row.end,
        },
        owner,
        name,
      ),
    );
  }
  const ownerFrom = shiftCivil(
    civilDateOf(new Date(bounds.start).toISOString(), snapshot.timeZone),
    -1,
  );
  const lastInWindow = new Date(bounds.end - 1).toISOString();
  const ownerTo = shiftCivil(civilDateOf(lastInWindow, snapshot.timeZone), 1);
  const seriesOnly = { ...snapshot, none: [] };
  for (const row of expandRange(seriesOnly, ownerFrom, ownerTo)) {
    if (
      row.visibility !== 'public' ||
      row.state !== 'scheduled' ||
      row.start === undefined ||
      row.end === undefined ||
      !overlapsWindow(row.start, row.end, bounds)
    ) {
      continue;
    }
    if (hits.has(row.id)) {
      continue;
    }
    hits.set(
      row.id,
      visitorOccurrence(
        {
          id: row.id,
          state: 'scheduled',
          visibility: 'public',
          title: row.title,
          location: row.location,
          description: row.description,
          date: civilDateOf(row.start, viewerZone),
          start: row.start,
          end: row.end,
        },
        owner,
        name,
      ),
    );
  }
  return [...hits.values()].sort(
    (left, right) =>
      left.date.localeCompare(right.date) ||
      (left.start ?? '').localeCompare(right.start ?? '') ||
      left.id.localeCompare(right.id),
  );
}

function visitorOccurrence(
  row: {
    id: string;
    state: 'scheduled';
    visibility: 'public';
    title: string;
    location: string;
    description: string;
    date: string;
    start: string;
    end: string;
  },
  owner: { username: string; nickname: string | null },
  name: string,
): UsernameOccurrence {
  return {
    id: row.id,
    state: row.state,
    visibility: row.visibility,
    title: row.title,
    location: row.location,
    description: row.description,
    displayName: name,
    date: row.date,
    start: row.start,
    end: row.end,
    username: owner.username,
    nickname: owner.nickname,
  };
}

function overlapsWindow(
  start: string,
  end: string,
  bounds: { start: number; end: number },
): boolean {
  const sharedStart = Math.max(Date.parse(start), bounds.start);
  const sharedEnd = Math.min(Date.parse(end), bounds.end);
  return sharedStart < sharedEnd;
}

function shiftCivil(date: string, days: number): string {
  return Temporal.PlainDate.from(date).add({ days }).toString();
}

function parseCivilDate(value: string | undefined): string | undefined {
  if (value === undefined || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return undefined;
  }
  try {
    Temporal.PlainDate.from(value, { overflow: 'reject' });
    return value;
  } catch {
    return undefined;
  }
}

async function rollbackQuietly(client: PoolClient): Promise<void> {
  try {
    await client.query('ROLLBACK');
  } catch {
    return undefined;
  }
}
