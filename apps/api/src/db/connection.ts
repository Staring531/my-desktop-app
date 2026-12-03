import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import mysql, {
  type Pool as MysqlPool,
  type PoolConnection,
  type ResultSetHeader,
} from 'mysql2/promise';
import { bindMysqlQuery } from './sql';
import type { Pool, PoolClient, QueryResult } from './types';

export type { Pool, PoolClient, QueryResult } from './types';

export function createPersonalTimePool(databaseUrl: string): Pool {
  const parsed = new URL(databaseUrl);
  const pool = mysql.createPool({
    host: parsed.hostname,
    port: Number(parsed.port || 3306),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//, ''),
    waitForConnections: true,
    connectionLimit: 10,
    namedPlaceholders: false,
    timezone: 'Z',
    supportBigNumbers: true,
    bigNumberStrings: true,
    allowPublicKeyRetrieval: true,
  });
  return wrapPool(pool);
}

export function migrationsDirectory(): string {
  return join(__dirname, '../../migrations');
}

export async function applyMigrations(client: PoolClient, directory: string): Promise<void> {
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(255) NOT NULL PRIMARY KEY,
      applied_at DATETIME(3) NOT NULL
    )
  `);
  const files = readdirSync(directory)
    .filter((name) => name.endsWith('.sql'))
    .sort();
  for (const name of files) {
    const existing = await client.query('SELECT 1 AS ok FROM schema_migrations WHERE name = $1', [
      name,
    ]);
    if ((existing.rowCount ?? 0) > 0) {
      continue;
    }
    const sql = readFileSync(join(directory, name), 'utf8');
    for (const statement of splitMysqlStatements(sql)) {
      try {
        await client.query(statement);
      } catch (error) {
        if (!isTableAlreadyExists(error)) {
          throw error;
        }
      }
    }
    await client.query('INSERT INTO schema_migrations (name, applied_at) VALUES ($1, NOW(3))', [
      name,
    ]);
  }
}

function wrapPool(pool: MysqlPool): Pool {
  const run = async <T>(
    executor: Pick<MysqlPool, 'query'>,
    sql: string,
    params: unknown[] = [],
  ): Promise<QueryResult<T>> => {
    const bound = bindMysqlQuery(sql, params);
    try {
      const [result] = await executor.query(bound.sql, bound.params.map(mysqlParam));
      return normalizeResult<T>(result);
    } catch (error) {
      throw normalizeError(error);
    }
  };

  return {
    query: <T>(sql: string, params?: unknown[]) => run<T>(pool, sql, params),
    connect: async () => {
      const connection = await pool.getConnection();
      return wrapClient(connection, run);
    },
    end: async () => {
      await pool.end();
    },
  };
}

function wrapClient(
  connection: PoolConnection,
  run: <T>(
    executor: Pick<MysqlPool, 'query'>,
    sql: string,
    params?: unknown[],
  ) => Promise<QueryResult<T>>,
): PoolClient {
  return {
    query: <T>(sql: string, params?: unknown[]) => run<T>(connection, sql, params),
    release: () => {
      connection.release();
    },
  };
}

function normalizeResult<T>(result: unknown): QueryResult<T> {
  if (Array.isArray(result)) {
    return {
      rows: result as T[],
      rowCount: result.length,
    };
  }
  const header = result as ResultSetHeader;
  return {
    rows: [] as T[],
    rowCount: header.affectedRows ?? 0,
  };
}

const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/;

/** MySQL DATETIME rejects ISO instants. mysql2 writes a Date in UTC when timezone is Z. */
export function mysqlParam(value: unknown): unknown {
  if (typeof value !== 'string' || !ISO_INSTANT.test(value)) {
    return value;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date;
}

function normalizeError(error: unknown): unknown {
  if (typeof error !== 'object' || error === null) {
    return error;
  }
  const errno = 'errno' in error ? (error as { errno?: number }).errno : undefined;
  if (errno === 1062) {
    return Object.assign(error, { code: '23505' });
  }
  return error;
}

function isTableAlreadyExists(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'errno' in error &&
    (error as { errno?: number }).errno === 1050
  );
}

/** Split migration SQL on `;` while keeping trigger BEGIN/END bodies intact. */
export function splitMysqlStatements(sql: string): string[] {
  const withoutComments = sql
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n');
  const statements: string[] = [];
  let current = '';
  let inBegin = 0;
  for (const part of withoutComments.split(';')) {
    const trimmed = part.trim();
    if (trimmed.length === 0 && current.length === 0) {
      continue;
    }
    current = current.length === 0 ? part : `${current};${part}`;
    const upper = current.toUpperCase();
    const beginCount = (upper.match(/\bBEGIN\b/g) ?? []).length;
    const endCount = (upper.match(/\bEND\b(?!\s+(?:IF|LOOP|WHILE|REPEAT|CASE)\b)/g) ?? []).length;
    inBegin = beginCount - endCount;
    if (inBegin <= 0) {
      const statement = current.trim();
      if (statement.length > 0) {
        statements.push(statement);
      }
      current = '';
      inBegin = 0;
    }
  }
  if (current.trim().length > 0) {
    statements.push(current.trim());
  }
  return statements;
}
