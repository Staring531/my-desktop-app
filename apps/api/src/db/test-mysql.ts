import { randomUUID } from 'node:crypto';
import mysql from 'mysql2/promise';
import { applyMigrations, createPersonalTimePool, migrationsDirectory } from './connection';
import type { Pool } from './types';

export type MysqlTestContext = {
  pool: Pool;
  databaseUrl: string;
  databaseName: string;
  dispose: () => Promise<void>;
};

/**
 * Creates an isolated MySQL database for one test file.
 * Requires DATABASE_URL pointing at a MySQL server where the user can CREATE DATABASE.
 * Example: mysql://personal_timeline:123456@127.0.0.1:3306/personal_timeline
 */
export async function createMysqlTestContext(): Promise<MysqlTestContext> {
  const baseUrl = process.env.DATABASE_URL;
  if (baseUrl === undefined || baseUrl === '' || !baseUrl.startsWith('mysql')) {
    throw new Error(
      'API integration tests require DATABASE_URL as a mysql:// URL with CREATE DATABASE privilege',
    );
  }
  const admin = await mysql.createConnection(connectionOptions(baseUrl));
  const databaseName = `pt_${randomUUID().replace(/-/g, '').slice(0, 16)}`;
  try {
    await admin.query(
      `CREATE DATABASE \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
    );
  } finally {
    await admin.end();
  }

  const databaseUrl = rewriteDatabase(baseUrl, databaseName);
  const pool = createPersonalTimePool(databaseUrl);
  const client = await pool.connect();
  try {
    await applyMigrations(client, migrationsDirectory());
  } finally {
    client.release();
  }

  return {
    pool,
    databaseUrl,
    databaseName,
    dispose: async () => {
      try {
        await pool.end();
      } catch {
        // App tests close the pool through ClosePool on app.close(); ending twice is harmless.
      }
      const dropper = await mysql.createConnection(connectionOptions(baseUrl));
      try {
        await dropper.query(`DROP DATABASE IF EXISTS \`${databaseName}\``);
      } finally {
        await dropper.end();
      }
    },
  };
}

function connectionOptions(databaseUrl: string): mysql.ConnectionOptions {
  const parsed = new URL(databaseUrl);
  const database = parsed.pathname.replace(/^\//, '');
  return {
    host: parsed.hostname,
    port: Number(parsed.port || 3306),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    ...(database.length > 0 ? { database } : {}),
    multipleStatements: true,
    allowPublicKeyRetrieval: true,
  };
}

function rewriteDatabase(url: string, databaseName: string): string {
  const parsed = new URL(url);
  parsed.pathname = `/${databaseName}`;
  return parsed.toString();
}

/** True when a connection is waiting on InnoDB / metadata locks (best-effort). */
export async function hasWaitingLock(pool: Pool): Promise<boolean> {
  const waiting = await pool.query(
    `SELECT 1 AS ok
     FROM performance_schema.data_lock_waits
     LIMIT 1`,
  );
  if ((waiting.rowCount ?? 0) > 0) {
    return true;
  }
  const meta = await pool.query(
    `SELECT 1 AS ok
     FROM performance_schema.metadata_locks
     WHERE LOCK_STATUS = 'PENDING'
     LIMIT 1`,
  );
  return (meta.rowCount ?? 0) > 0;
}

export async function isMailLockHeld(pool: Pool): Promise<boolean> {
  const row = await pool.query<{ held: string | null }>(
    "SELECT IS_USED_LOCK('personal_time_mail') AS held",
  );
  return row.rows[0]?.held != null;
}
