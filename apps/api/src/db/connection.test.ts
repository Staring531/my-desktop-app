import { beforeEach, describe, expect, it, vi } from 'vitest';

const { createPool } = vi.hoisted(() => ({
  createPool: vi.fn(() => ({
    query: vi.fn(),
    getConnection: vi.fn(),
    end: vi.fn(),
  })),
}));

vi.mock('mysql2/promise', () => ({
  default: { createPool },
}));

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createPersonalTimePool, mysqlParam, splitMysqlStatements } from './connection';

describe('createPersonalTimePool', () => {
  beforeEach(() => {
    createPool.mockClear();
  });

  it('requests the MySQL RSA public key on a non-TLS connection', () => {
    createPersonalTimePool(
      'mysql://personal_timeline:123456@host.docker.internal:3306/personal_timeline',
    );

    expect(createPool).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'host.docker.internal',
        port: 3306,
        user: 'personal_timeline',
        password: '123456',
        database: 'personal_timeline',
        allowPublicKeyRetrieval: true,
      }),
    );
  });
});

describe('mysqlParam', () => {
  it('turns an ISO instant into a Date and leaves other values unchanged', () => {
    const instant = '2026-12-01T07:00:00.000Z';
    expect(mysqlParam(instant)).toEqual(new Date(instant));
    expect(mysqlParam('2026-12-01')).toBe('2026-12-01');
    expect(mysqlParam('Focus')).toBe('Focus');
    expect(mysqlParam(3)).toBe(3);
  });
});

describe('splitMysqlStatements', () => {
  it('keeps END IF inside the trigger body', () => {
    const sql = readFileSync(join(__dirname, '../../migrations/001_personal_time.sql'), 'utf8');
    const statements = splitMysqlStatements(sql);
    const insertTrigger = statements.find((statement) =>
      statement.includes('events_detached_from_event_insert'),
    );

    expect(insertTrigger).toContain('END IF;');
    expect(insertTrigger?.trimEnd().endsWith('END')).toBe(true);
    expect(statements.some((statement) => statement.includes('CREATE TABLE series_freezes'))).toBe(
      true,
    );
  });
});
