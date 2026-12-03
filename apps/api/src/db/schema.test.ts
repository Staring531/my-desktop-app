import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { migrationsDirectory } from './connection';
import { createMysqlTestContext } from './test-mysql';
import type { Pool } from './types';

describe('personal-time schema', () => {
  let pool: Pool;
  let dispose: () => Promise<void> = async () => {};

  beforeAll(async () => {
    const ctx = await createMysqlTestContext();
    pool = ctx.pool;
    dispose = ctx.dispose;
  }, 120_000);

  afterAll(async () => {
    await dispose();
  });

  it('creates the ten first-delivery tables and no later-delivery table', async () => {
    const tables = await pool.query<{ table_name: string }>(
      `SELECT table_name AS table_name
       FROM information_schema.tables
       WHERE table_schema = DATABASE() AND table_type = 'BASE TABLE'
       ORDER BY table_name`,
    );
    expect(tables.rows.map((row) => row.table_name)).toEqual([
      'accounts',
      'calendars',
      'events',
      'mail_gate',
      'proofs',
      'retired_usernames',
      'schema_migrations',
      'series_absences',
      'series_choices',
      'series_freezes',
      'series_skip_rules',
      'sessions',
    ]);
    const columns = await pool.query<{ column_name: string }>(
      `SELECT column_name AS column_name
       FROM information_schema.columns
       WHERE table_schema = DATABASE() AND table_name IN ('sessions', 'proofs')`,
    );
    const names = columns.rows.map((row) => row.column_name);
    expect(names).not.toContain('expires_at');
    expect(names).not.toContain('lifetime');
  });

  it('rejects a second username, a second email, and a second calendar', async () => {
    const accountId = randomUUID();
    await pool.query(
      `INSERT INTO accounts (id, username, email, password_hash, timezone)
       VALUES ($1, 'sam', 'sam@example.com', 'hash', 'America/New_York')`,
      [accountId],
    );
    const account = await pool.query<{ id: string }>('SELECT id FROM accounts WHERE id = $1', [
      accountId,
    ]);
    expect(account.rows[0]?.id).toBe(accountId);
    await expect(
      pool.query(
        `INSERT INTO accounts (id, username, email, password_hash, timezone)
         VALUES (UUID(), 'sam', 'other@example.com', 'hash', 'America/New_York')`,
      ),
    ).rejects.toMatchObject({ code: '23505' });
    await expect(
      pool.query(
        `INSERT INTO accounts (id, username, email, password_hash, timezone)
         VALUES (UUID(), 'other', 'sam@example.com', 'hash', 'America/New_York')`,
      ),
    ).rejects.toMatchObject({ code: '23505' });
    await pool.query(
      `INSERT INTO calendars (id, owner_account_id, kind)
       VALUES (UUID(), $1, 'personal')`,
      [accountId],
    );
    await expect(
      pool.query(
        `INSERT INTO calendars (id, owner_account_id, kind)
         VALUES (UUID(), $1, 'personal')`,
        [accountId],
      ),
    ).rejects.toMatchObject({ code: '23505' });
  });

  it('keeps a detached event and its series id after the series row is deleted', async () => {
    const accountId = randomUUID();
    await pool.query(
      `INSERT INTO accounts (id, username, email, password_hash, timezone)
       VALUES ($1, 'detached-owner', 'detached@example.com', 'hash', 'UTC')`,
      [accountId],
    );
    const calendarId = randomUUID();
    await pool.query(
      `INSERT INTO calendars (id, owner_account_id, kind)
       VALUES ($1, $2, 'personal')`,
      [calendarId, accountId],
    );
    const seriesId = randomUUID();
    await pool.query(
      `INSERT INTO events (
         id, calendar_id, creator_account_id, repetition, title, location, description,
         visibility, local_start, local_end, anchor_date
       ) VALUES (
         $1, $2, $3, 'daily', 'Series', '', '',
         'private', '09:00', '10:00', '2026-01-01'
       )`,
      [seriesId, calendarId, accountId],
    );
    const detachedId = randomUUID();
    await pool.query(
      `INSERT INTO events (
         id, calendar_id, creator_account_id, repetition, title, location, description,
         visibility, start_instant, end_instant, detached_from_event_id, original_start_instant
       ) VALUES (
         $1, $2, $3, 'none', 'Detached', '', '',
         'private', '2026-01-02 09:00:00', '2026-01-02 10:00:00', $4, '2026-01-02 09:00:00'
       )`,
      [detachedId, calendarId, accountId, seriesId],
    );
    await pool.query('DELETE FROM series_freezes WHERE series_event_id = $1', [seriesId]);
    await pool.query('DELETE FROM series_absences WHERE series_event_id = $1', [seriesId]);
    await pool.query('DELETE FROM series_skip_rules WHERE series_event_id = $1', [seriesId]);
    await pool.query('DELETE FROM series_choices WHERE series_event_id = $1', [seriesId]);
    await pool.query('DELETE FROM events WHERE id = $1', [seriesId]);
    const remaining = await pool.query<{ detached_from_event_id: string }>(
      'SELECT detached_from_event_id FROM events WHERE id = $1',
      [detachedId],
    );
    expect(remaining.rows[0]?.detached_from_event_id).toBe(seriesId);
    expect(
      readFileSync(join(migrationsDirectory(), '001_personal_time.sql'), 'utf8'),
    ).not.toContain('team-record.json');
  });
});
