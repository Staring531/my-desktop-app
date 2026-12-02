import 'reflect-metadata';
import { randomUUID } from 'node:crypto';
import { NestFactory } from '@nestjs/core';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { INestApplication } from '@nestjs/common';
import type { Pool } from '../db/types';
import { createApplication } from '../app.module';
import { createMysqlTestContext } from '../db/test-mysql';
import type { MailPort, ProofMessage } from '../mail/protocol';

describe('GET /api/calendars/:username', () => {
  const mail = new RecordingMail();
  let pool: Pool;
  let dispose: () => Promise<void> = async () => {};
  let app: INestApplication;
  let baseUrl = '';
  let ownerCookie = '';
  let visitorCookie = '';
  let ownerCalendarId = '';
  let visitorCalendarId = '';
  const publicId = randomUUID();
  const privateId = randomUUID();
  const overnightId = randomUUID();
  const longId = randomUUID();
  const crossId = randomUUID();
  const lines: string[] = [];
  let originalInfo: typeof console.info;

  beforeAll(async () => {
    const ctx = await createMysqlTestContext();
    pool = ctx.pool;
    dispose = ctx.dispose;
    app = await NestFactory.create(createApplication({ pool, mail }), { logger: false });
    await app.listen(0, '127.0.0.1');
    const address = app.getHttpServer().address();
    if (address === null || typeof address === 'string') {
      throw new Error('calendars test server has no port');
    }
    baseUrl = `http://127.0.0.1:${address.port}`;
    originalInfo = console.info;
    console.info = (...args: unknown[]) => {
      lines.push(args.map(String).join(' '));
    };
    await verify(baseUrl, mail, 'studio', 'studio@example.com', 'America/New_York');
    await verify(baseUrl, mail, 'river', 'river@example.com', 'Asia/Tokyo');
    ownerCookie = await login(baseUrl, 'studio@example.com');
    visitorCookie = await login(baseUrl, 'river@example.com');
    const owner = await account(pool, 'studio@example.com');
    const visitor = await account(pool, 'river@example.com');
    ownerCalendarId = owner.calendarId;
    visitorCalendarId = visitor.calendarId;
    await insertEvent(pool, {
      id: publicId,
      calendarId: owner.calendarId,
      accountId: owner.id,
      title: 'Public studio',
      visibility: 'public',
      start: '2026-03-02T04:00:00.000Z',
      end: '2026-03-02T05:00:00.000Z',
    });
    await insertEvent(pool, {
      id: privateId,
      calendarId: owner.calendarId,
      accountId: owner.id,
      title: 'Private studio',
      visibility: 'private',
      start: '2026-03-02T18:00:00.000Z',
      end: '2026-03-02T19:00:00.000Z',
    });
    await insertEvent(pool, {
      id: overnightId,
      calendarId: owner.calendarId,
      accountId: owner.id,
      title: 'Overnight public',
      visibility: 'public',
      start: '2026-03-02T15:00:00.000Z',
      end: '2026-03-03T01:00:00.000Z',
    });
    await insertEvent(pool, {
      id: longId,
      calendarId: owner.calendarId,
      accountId: owner.id,
      title: 'Long public',
      visibility: 'public',
      start: '2026-02-01T00:00:00.000Z',
      end: '2026-03-05T00:00:00.000Z',
    });
    await insertEvent(pool, {
      id: crossId,
      calendarId: owner.calendarId,
      accountId: owner.id,
      title: 'Cross midnight public',
      visibility: 'public',
      start: '2026-03-02T14:00:00.000Z',
      end: '2026-03-02T17:00:00.000Z',
    });
  }, 120_000);

  afterAll(async () => {
    console.info = originalInfo;
    await app.close();
    await dispose();
  });

  it('returns the owner username-route body with public, private, username, and nickname', async () => {
    const response = await read(baseUrl, ownerCookie, 'studio', '2026-03-01', '2026-03-03');
    expect(response.status).toBe(200);
    expect(response.body.result).toBe('ok');
    expect(response.body.owner).toBe(true);
    expect(response.body.timezone).toBe('America/New_York');
    expect(response.body.calendar).toEqual({ id: ownerCalendarId, kind: 'personal' });
    const titles = response.body.occurrences?.map((row) => row.title) ?? [];
    expect(titles).toContain('Public studio');
    expect(titles).toContain('Private studio');
    expect(response.body.occurrences?.every((row) => row.username === 'studio')).toBe(true);
    const text = JSON.stringify(response.body);
    expect(text).not.toContain('studio@example.com');
  });

  it('returns visitor public overlap in the viewer timezone without private rows or instants', async () => {
    const response = await read(baseUrl, visitorCookie, 'studio', '2026-03-02', '2026-03-02');
    expect(response.status).toBe(200);
    expect(response.body.result).toBe('ok');
    expect(response.body.owner).toBe(false);
    expect(response.body.timezone).toBe('Asia/Tokyo');
    const titles = response.body.occurrences?.map((row) => row.title) ?? [];
    expect(titles).toContain('Public studio');
    expect(titles).not.toContain('Private studio');
    const long = response.body.occurrences?.filter((row) => row.id === longId) ?? [];
    expect(long).toHaveLength(1);
    expect(long[0]?.location).toBe('');
    expect(response.body.occurrences?.every((row) => row.instants === undefined)).toBe(true);
    expect(response.body.occurrences?.every((row) => row.originalStart === undefined)).toBe(true);
    const later = await read(baseUrl, visitorCookie, 'studio', '2026-03-03', '2026-03-03');
    const overnight = later.body.occurrences?.find((row) => row.id === crossId);
    expect(overnight?.date).toBe('2026-03-02');
    const text = JSON.stringify(response.body);
    expect(text).not.toContain('Private studio');
    expect(text).not.toContain(privateId);
    expect(text).not.toContain('@');
  });

  it('keeps GET /api/calendar owner-only for another cookie', async () => {
    const response = await fetch(
      `${baseUrl}/api/calendar?from=2026-03-01&to=2026-03-31&accountId=${ownerCalendarId}`,
      { headers: { cookie: visitorCookie } },
    );
    const body = (await response.json()) as {
      result: string;
      calendar?: { id: string };
      occurrences?: Array<{ title: string }>;
    };
    expect(response.status).toBe(200);
    expect(body.calendar).toEqual({ id: visitorCalendarId, kind: 'personal' });
    expect(body.occurrences ?? []).toEqual([]);
    expect(JSON.stringify(body)).not.toContain('Public studio');
    expect(JSON.stringify(body)).not.toContain(ownerCalendarId);
  });

  it('rejects invalid dates and logged-out vs not_found as specified', async () => {
    expect(await read(baseUrl, ownerCookie, 'studio', '2026-13-01', '2026-03-02')).toMatchObject({
      status: 400,
      body: { result: 'save_rejected' },
    });
    const missingRange = await fetch(`${baseUrl}/api/calendars/studio`, {
      headers: { cookie: ownerCookie },
    });
    expect(missingRange.status).toBe(400);
    expect(await missingRange.json()).toEqual({ result: 'save_rejected' });
    expect(
      await post(baseUrl, '/api/registrations', {
        username: 'pending',
        email: 'pending@example.com',
        password: 'secret-phrase',
        timezone: 'America/New_York',
      }),
    ).toEqual({ status: 200, body: { result: 'ok' } });
    expect(await read(baseUrl, visitorCookie, 'pending', '2026-03-01', '2026-03-02')).toEqual({
      status: 404,
      body: { result: 'not_found' },
    });
    expect(await read(baseUrl, visitorCookie, 'gone-user', '2026-03-01', '2026-03-02')).toEqual({
      status: 404,
      body: { result: 'not_found' },
    });
    const missing = await read(baseUrl, undefined, 'studio', '2026-03-01', '2026-03-02');
    const unknown = await read(baseUrl, undefined, 'gone-user', '2026-03-01', '2026-03-02');
    expect(missing).toEqual(unknown);
    expect(missing).toEqual({ status: 401, body: { result: 'logged_out' } });
    expect(JSON.stringify(missing.body)).not.toContain('calendar');
  });

  it('returns not_found for visitor writes against the owner event id', async () => {
    const choice = await send(baseUrl, 'POST', `/api/events/${publicId}/choices`, visitorCookie, {
      date: '2026-03-02',
      instant: '2026-03-02T04:00:00.000Z',
    });
    expect(choice).toEqual({ status: 404, body: { result: 'not_found' } });
    const created = await send(baseUrl, 'PUT', '/api/events', visitorCookie, {
      title: 'Visitor own',
      location: '',
      description: '',
      visibility: 'private',
      repetition: 'none',
      start: { date: '2026-04-01', time: '09:00' },
      end: { date: '2026-04-01', time: '10:00' },
    });
    expect(created.status).toBe(200);
    expect(created.body.result).toBe('ok');
    const visitorEvents = await pool.query<{ title: string }>(
      `SELECT e.title FROM events e
       JOIN calendars c ON c.id = e.calendar_id
       WHERE c.id = $1`,
      [visitorCalendarId],
    );
    expect(visitorEvents.rows.map((row) => row.title)).toContain('Visitor own');
    const ownerEvents = await pool.query<{ title: string }>(
      `SELECT e.title FROM events e WHERE e.calendar_id = $1`,
      [ownerCalendarId],
    );
    expect(ownerEvents.rows.map((row) => row.title)).not.toContain('Visitor own');
  });

  it('returns owner skipped and choice_required rows with instants', async () => {
    expect(
      (
        await saveEvent(baseUrl, ownerCookie, {
          title: 'March skip',
          visibility: 'public',
          repetition: 'daily',
          start: { date: '2026-03-07', time: '09:00' },
          end: { date: '2026-03-07', time: '10:00' },
        })
      ).status,
    ).toBe(200);
    expect(
      (
        await saveEvent(baseUrl, ownerCookie, {
          title: 'Choice series',
          visibility: 'public',
          repetition: 'daily',
          start: { date: '2026-11-01', time: '09:00' },
          end: { date: '2026-11-01', time: '10:00' },
        })
      ).status,
    ).toBe(200);
    const marchId = await idByTitle(pool, 'March skip');
    const choiceId = await idByTitle(pool, 'Choice series');
    await pool.query(
      `INSERT INTO series_skip_rules (series_event_id, timezone, local_start, local_end)
       VALUES ($1, 'America/New_York', '02:30', '03:30')`,
      [marchId],
    );
    await pool.query(
      `INSERT INTO series_choices (series_event_id, civil_date, earlier_instant, later_instant)
       VALUES ($1, '2026-11-01', '2026-11-01 05:30:00.000', '2026-11-01 06:30:00.000')`,
      [choiceId],
    );
    const skipped = await read(baseUrl, ownerCookie, 'studio', '2026-03-08', '2026-03-08');
    expect(skipped.body.occurrences?.find((row) => row.id === marchId)?.state).toBe('skipped');
    const required = await read(baseUrl, ownerCookie, 'studio', '2026-11-01', '2026-11-01');
    const choiceRow = required.body.occurrences?.find((row) => row.id === choiceId);
    expect(choiceRow?.state).toBe('choice_required');
    expect(choiceRow?.instants).toEqual(['2026-11-01T05:30:00.000Z', '2026-11-01T06:30:00.000Z']);
    const visitorChoice = await read(baseUrl, visitorCookie, 'studio', '2026-11-01', '2026-11-01');
    expect(visitorChoice.body.occurrences?.some((row) => row.id === choiceId)).toBe(false);
    const chosen = await send(baseUrl, 'POST', `/api/events/${choiceId}/choices`, ownerCookie, {
      date: '2026-11-01',
      instant: '2026-11-01T05:30:00.000Z',
    });
    expect(chosen).toEqual({ status: 200, body: { result: 'ok' } });
  });

  it('returns a public series occurrence that overlaps the visitor civil window', async () => {
    await verify(baseUrl, mail, 'isle', 'isle@example.com', 'Etc/GMT+12');
    await verify(baseUrl, mail, 'kiri', 'kiri@example.com', 'Pacific/Kiritimati');
    const isleCookie = await login(baseUrl, 'isle@example.com');
    const kiriCookie = await login(baseUrl, 'kiri@example.com');
    expect(
      (
        await saveEvent(baseUrl, isleCookie, {
          title: 'Island night',
          visibility: 'public',
          repetition: 'daily',
          start: { date: '2026-03-01', time: '23:00' },
          end: { date: '2026-03-01', time: '23:30' },
        })
      ).status,
    ).toBe(200);
    const response = await read(baseUrl, kiriCookie, 'isle', '2026-03-03', '2026-03-03');
    expect(response.status).toBe(200);
    expect(response.body.timezone).toBe('Pacific/Kiritimati');
    expect(response.body.occurrences?.map((row) => row.title)).toContain('Island night');
  });

  it('rejects an unresolvable visitor timezone', async () => {
    await pool.query(`UPDATE accounts SET timezone = 'Not/A_Zone' WHERE email = $1`, [
      'river@example.com',
    ]);
    expect(await read(baseUrl, visitorCookie, 'studio', '2026-03-02', '2026-03-02')).toEqual({
      status: 400,
      body: { result: 'save_rejected' },
    });
    await pool.query(`UPDATE accounts SET timezone = 'Asia/Tokyo' WHERE email = $1`, [
      'river@example.com',
    ]);
  });

  it('omits q, email, and nickname from username-calendar logs', () => {
    const usernameLines = lines.filter((line) => line.includes('read-calendar-username'));
    expect(usernameLines.length).toBeGreaterThan(0);
    const text = usernameLines.join('\n');
    expect(text).not.toContain('q=');
    expect(text).not.toContain('@');
    expect(text).not.toContain('nickname');
    expect(text).toContain('read-calendar-username result=');
    const loggedOut = usernameLines.find((line) => line.includes('result=logged_out'));
    expect(loggedOut).toBeDefined();
    expect(loggedOut).not.toContain('username=');
  });
});

class RecordingMail implements MailPort {
  messages: ProofMessage[] = [];

  canSend(): Promise<boolean> {
    return Promise.resolve(true);
  }

  sendProof(message: ProofMessage): Promise<'accepted'> {
    this.messages.push(message);
    return Promise.resolve('accepted');
  }
}

async function verify(
  baseUrl: string,
  mail: RecordingMail,
  username: string,
  email: string,
  timezone: string,
) {
  const before = mail.messages.length;
  const response = await fetch(`${baseUrl}/api/registrations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username, email, password: 'secret-phrase', timezone }),
  });
  expect(response.status).toBe(200);
  const code = mail.messages[before]?.code ?? '';
  const verified = await fetch(`${baseUrl}/api/registrations/verify`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code }),
  });
  expect(verified.status).toBe(200);
}

async function login(baseUrl: string, email: string): Promise<string> {
  const response = await fetch(`${baseUrl}/api/sessions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password: 'secret-phrase' }),
  });
  expect(response.status).toBe(200);
  return response.headers.getSetCookie()[0]?.split(';')[0] ?? '';
}

async function read(
  baseUrl: string,
  cookie: string | undefined,
  username: string,
  from: string,
  to: string,
) {
  const response = await fetch(
    `${baseUrl}/api/calendars/${encodeURIComponent(username)}?from=${from}&to=${to}`,
    { headers: cookie === undefined ? {} : { cookie } },
  );
  return {
    status: response.status,
    body: (await response.json()) as {
      result: string;
      timezone?: string;
      owner?: boolean;
      calendar?: { id: string; kind: string };
      occurrences?: Array<{
        id: string;
        title: string;
        date?: string;
        state?: string;
        location?: string;
        username?: string;
        instants?: string[];
        originalStart?: string;
      }>;
    },
  };
}

async function post(baseUrl: string, path: string, body: unknown) {
  const response = await fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: (await response.json()) as { result: string } };
}

async function saveEvent(baseUrl: string, cookie: string, body: unknown) {
  const response = await fetch(`${baseUrl}/api/events`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: (await response.json()) as { result: string } };
}

async function idByTitle(pool: Pool, title: string): Promise<string> {
  const result = await pool.query<{ id: string }>('SELECT id FROM events WHERE title = $1', [
    title,
  ]);
  return result.rows[0]?.id ?? '';
}

async function send(baseUrl: string, method: string, path: string, cookie: string, body: unknown) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: (await response.json()) as { result: string } };
}

async function account(pool: Pool, email: string): Promise<{ id: string; calendarId: string }> {
  const result = await pool.query<{ id: string; calendar_id: string }>(
    `SELECT a.id, c.id AS calendar_id
     FROM accounts a
     JOIN calendars c ON c.owner_account_id = a.id
     WHERE a.email = $1`,
    [email],
  );
  const row = result.rows[0];
  if (row === undefined) {
    throw new Error('account missing');
  }
  return { id: row.id, calendarId: row.calendar_id };
}

async function insertEvent(
  pool: Pool,
  event: {
    id: string;
    calendarId: string;
    accountId: string;
    title: string;
    visibility: 'public' | 'private';
    start: string;
    end: string;
  },
): Promise<void> {
  await pool.query(
    `INSERT INTO events (
       id, calendar_id, creator_account_id, repetition, title, location, description, visibility,
       start_instant, end_instant
     ) VALUES ($1, $2, $3, 'none', $4, '', '', $5, $6, $7)`,
    [
      event.id,
      event.calendarId,
      event.accountId,
      event.title,
      event.visibility,
      new Date(event.start),
      new Date(event.end),
    ],
  );
}
