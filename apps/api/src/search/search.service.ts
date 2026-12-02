import { Inject, Injectable } from '@nestjs/common';
import type { Pool, PoolClient } from '../db/types';
import { DATABASE_POOL } from '../db/pool-token';
import { formatOperationLog } from '../results/log';
import { httpStatus, resultBody, type ResultName } from '../results/results';
import { readPresentedSession } from '../session/cookie';
import { lockOpenSession } from '../session/session.service';

type SearchAccount = { username: string; nickname: string | null };

type SearchBody = { result: 'ok'; accounts: SearchAccount[] } | { result: ResultName };

@Injectable()
export class SearchService {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  async search(
    cookieHeader: string | undefined,
    q: string | undefined,
  ): Promise<{ status: number; body: SearchBody }> {
    const client = await this.pool.connect();
    try {
      const outcome = await searchPeople(client, cookieHeader, q);
      console.info(
        formatOperationLog({
          operation: 'search-people',
          result: outcome.body.result,
          ...(outcome.accountId === undefined ? {} : { accountId: outcome.accountId }),
        }),
      );
      return { status: outcome.status, body: outcome.body };
    } finally {
      client.release();
    }
  }
}

async function searchPeople(
  client: PoolClient,
  cookieHeader: string | undefined,
  q: string | undefined,
): Promise<{ status: number; body: SearchBody; accountId?: string }> {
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
    if (q === undefined || q === '' || isOnlySpaces(q)) {
      await client.query('COMMIT');
      return {
        status: httpStatus.ok,
        accountId: open.accountId,
        body: { result: 'ok', accounts: [] },
      };
    }
    const usernameHit = await client.query<SearchAccount>(
      `SELECT username, nickname FROM accounts
       WHERE verified_at IS NOT NULL AND username = $1`,
      [q],
    );
    const usernameRow = usernameHit.rows[0];
    if (usernameRow !== undefined) {
      await client.query('COMMIT');
      return {
        status: httpStatus.ok,
        accountId: open.accountId,
        body: { result: 'ok', accounts: [usernameRow] },
      };
    }
    const nicknameHits = await client.query<SearchAccount>(
      `SELECT username, nickname FROM accounts
       WHERE verified_at IS NOT NULL AND nickname = $1
       ORDER BY username ASC`,
      [q],
    );
    await client.query('COMMIT');
    return {
      status: httpStatus.ok,
      accountId: open.accountId,
      body: { result: 'ok', accounts: nicknameHits.rows },
    };
  } catch {
    await rollbackQuietly(client);
    return { status: httpStatus.operation_failed, body: resultBody('operation_failed') };
  }
}

function isOnlySpaces(value: string): boolean {
  return value.length > 0 && [...value].every((character) => character === '\u0020');
}

async function rollbackQuietly(client: PoolClient): Promise<void> {
  try {
    await client.query('ROLLBACK');
  } catch {
    return undefined;
  }
}
