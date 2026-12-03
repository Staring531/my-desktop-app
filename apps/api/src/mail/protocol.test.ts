import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createMysqlTestContext, hasWaitingLock, isMailLockHeld } from '../db/test-mysql';
import type { Pool, PoolClient } from '../db/types';
import { runProofSend, type MailPort, type ProofMessage } from './protocol';

describe('mail lock', () => {
  let pool: Pool;
  let dispose: () => Promise<void> = async () => {};

  beforeAll(async () => {
    const ctx = await createMysqlTestContext();
    pool = ctx.pool;
    dispose = ctx.dispose;
    await pool.query('CREATE TABLE probe (id INT NOT NULL PRIMARY KEY, note TEXT NOT NULL)');
  }, 120_000);

  afterAll(async () => {
    await dispose();
  });

  it('writes nothing when the port cannot send, then asks again and can succeed', async () => {
    let asked = 0;
    const unable: MailPort = {
      canSend() {
        asked += 1;
        return Promise.resolve(false);
      },
      sendProof() {
        return Promise.resolve('accepted');
      },
    };
    const logs: string[] = [];
    const client = await pool.connect();
    try {
      const outcome = await send(client, unable, logs, 'ada@example.com');
      expect(outcome).toEqual({ status: 503, body: { result: 'send_failed' } });
      expect(await probeCount(pool)).toBe(0);
      expect(logs.join('\n')).not.toContain('ada@example.com');
    } finally {
      client.release();
    }

    const able: MailPort = {
      canSend() {
        asked += 1;
        return Promise.resolve(true);
      },
      sendProof(message: ProofMessage) {
        expect(message.to).toBe('ada@example.com');
        return Promise.resolve('accepted');
      },
    };
    const again = await pool.connect();
    try {
      const outcome = await send(again, able, [], 'ada@example.com');
      expect(outcome.body.result).toBe('ok');
      expect(await probeCount(pool)).toBe(1);
      expect(asked).toBe(2);
    } finally {
      again.release();
      await pool.query('DELETE FROM probe');
    }
  });

  it('rolls back a rejected message and fails the waiter too', async () => {
    let release: ((value: 'rejected') => void) | undefined;
    let sending = false;
    const held = new Promise<'rejected'>((resolve) => {
      release = resolve;
    });
    const mail: MailPort = {
      canSend() {
        return Promise.resolve(true);
      },
      sendProof() {
        sending = true;
        return held;
      },
    };
    const firstClient = await pool.connect();
    const secondClient = await pool.connect();
    const firstLogs: string[] = [];
    const first = send(firstClient, mail, firstLogs, 'ada@example.com');
    await waitUntil(() => sending);
    const second = send(secondClient, mail, [], 'bee@example.com');
    expect(await isMailLockHeld(pool)).toBe(true);
    await waitForUngrantedLock(pool);
    release?.('rejected');
    const [leader, waiter] = await Promise.all([first, second]);
    firstClient.release();
    secondClient.release();
    expect(leader).toEqual({ status: 503, body: { result: 'send_failed' } });
    expect(waiter).toEqual({ status: 503, body: { result: 'send_failed' } });
    expect(await probeCount(pool)).toBe(0);
    expect(await isMailLockHeld(pool)).toBe(false);
    expect(firstLogs.join('\n')).toContain('send failed');
    expect(firstLogs.join('\n')).not.toContain('ada@example.com');
    expect(firstLogs.join('\n')).not.toContain('bee@example.com');
  });

  it('returns operation_failed after an accepted message when the write path fails', async () => {
    // MySQL has no deferred constraint triggers, so the failure is injected after the
    // provider has accepted the message but before COMMIT: the port writes a second row
    // through the same transaction and a BEFORE INSERT trigger rejects it with SIGNAL.
    await pool.query(`
      CREATE TRIGGER probe_reject
      BEFORE INSERT ON probe
      FOR EACH ROW
      BEGIN
        IF NEW.note = 'reject-on-commit' THEN
          SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'provider failed for ada@example.com stack Error';
        END IF;
      END
    `);
    const logs: string[] = [];
    const client = await pool.connect();
    let providerAccepted = false;
    try {
      const outcome = await send(
        client,
        {
          canSend() {
            return Promise.resolve(true);
          },
          async sendProof() {
            providerAccepted = true;
            await client.query("INSERT INTO probe (id, note) VALUES (2, 'reject-on-commit')");
            return 'accepted' as const;
          },
        },
        logs,
        'ada@example.com',
      );
      expect(providerAccepted).toBe(true);
      expect(outcome).toEqual({ status: 500, body: { result: 'operation_failed' } });
      expect(JSON.stringify(outcome.body)).not.toContain('ada@example.com');
      expect(JSON.stringify(outcome.body)).not.toContain('stack');
      expect(logs.join('\n')).not.toContain('ada@example.com');
      expect(await probeCount(pool)).toBe(0);
    } finally {
      client.release();
      await pool.query('DROP TRIGGER probe_reject');
    }
  });
});

function send(
  client: PoolClient,
  port: MailPort,
  logs: string[],
  recipient: string,
): Promise<{ status: number; body: { result: string } }> {
  return runProofSend({
    client,
    port,
    operation: 'register',
    waitMs: 1_000,
    log(line) {
      logs.push(line);
    },
    prepare(db) {
      return db
        .query('INSERT INTO probe (id, note) VALUES (1, $1)', [recipient])
        .then(() => ({ action: 'send' as const, message: { to: recipient, code: 'proof-code' } }));
    },
  });
}

async function probeCount(pool: Pool): Promise<number> {
  const result = await pool.query<{ count: string }>(
    'SELECT CAST(count(*) AS CHAR) AS count FROM probe',
  );
  return Number(result.rows[0]?.count ?? 0);
}

async function waitUntil(ready: () => boolean): Promise<void> {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (ready()) {
      return;
    }
    await delay(20);
  }
  throw new Error('the mail call did not start');
}

async function waitForUngrantedLock(pool: Pool): Promise<void> {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (await hasWaitingLock(pool)) {
      return;
    }
    await delay(20);
  }
  throw new Error('the waiter did not block on the mail lock');
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
