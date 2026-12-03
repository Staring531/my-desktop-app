import type { PoolClient } from './types';

/** Session-scoped named lock (MySQL GET_LOCK). Caller must release. */
export async function acquireNamedLock(
  client: PoolClient,
  name: string,
  waitSeconds = 10,
): Promise<boolean> {
  const result = await client.query<{ acquired: number }>('SELECT GET_LOCK($1, $2) AS acquired', [
    lockName(name),
    waitSeconds,
  ]);
  return Number(result.rows[0]?.acquired) === 1;
}

export async function releaseNamedLock(client: PoolClient, name: string): Promise<void> {
  await client.query('SELECT RELEASE_LOCK($1) AS released', [lockName(name)]);
}

/** MySQL GET_LOCK names are capped at 64 characters. */
function lockName(name: string): string {
  if (name.length <= 64) {
    return name;
  }
  return name.slice(0, 64);
}

export function usernameLockName(username: string): string {
  return `pt_user:${username}`;
}
