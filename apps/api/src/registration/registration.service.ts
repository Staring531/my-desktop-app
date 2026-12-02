import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { acquireNamedLock, releaseNamedLock, usernameLockName } from '../db/locks';
import type { Pool, PoolClient } from '../db/types';
import { DATABASE_POOL } from '../db/pool-token';
import { storedNickname } from '../identity/display-name';
import { MAIL_PORT } from '../mail/mail-token';
import {
  runProofSend,
  type MailPort,
  type PreparedSend,
  type ProofSendOutcome,
} from '../mail/protocol';
import { createProofCode, hashPassword, passwordMatches } from '../results/secrets';
import { resolveTimeZone } from '../time/civil-time';
import { verificationResendReady } from './verification.service';

export type RegistrationInput = {
  username: string;
  email: string;
  password: string;
  timezone: string;
  nickname?: string;
};

@Injectable()
export class RegistrationService {
  constructor(
    @Inject(DATABASE_POOL) private readonly pool: Pool,
    @Inject(MAIL_PORT) private readonly mail: MailPort,
  ) {}

  async register(body: unknown): Promise<ProofSendOutcome> {
    const input = parseRegistration(body);
    if (input === undefined) {
      return { status: 400, body: { result: 'save_rejected' } };
    }
    const client = await this.pool.connect();
    try {
      return await runProofSend({
        client,
        port: this.mail,
        operation: 'register',
        prepare: (db) => prepareRegistration(db, input),
      });
    } finally {
      client.release();
    }
  }

  async resend(body: unknown): Promise<ProofSendOutcome> {
    const input = parseResend(body);
    if (input === undefined) {
      return { status: 400, body: { result: 'save_rejected' } };
    }
    const client = await this.pool.connect();
    try {
      return await runProofSend({
        client,
        port: this.mail,
        operation: 'resend-verification',
        prepare: (db) => prepareResend(db, input),
      });
    } finally {
      client.release();
    }
  }
}

async function prepareRegistration(
  client: PoolClient,
  input: RegistrationInput,
): Promise<PreparedSend> {
  if (!resolveTimeZone(input.timezone)) {
    return { action: 'result', result: 'save_rejected' };
  }
  const locked = await acquireNamedLock(client, usernameLockName(input.username));
  if (!locked) {
    return { action: 'result', result: 'operation_failed' };
  }
  try {
    const retired = await client.query(
      'SELECT 1 AS ok FROM retired_usernames WHERE username = $1',
      [input.username],
    );
    if ((retired.rowCount ?? 0) > 0) {
      return { action: 'result', result: 'registration_rejected' };
    }
    const existing = await client.query(
      'SELECT 1 AS ok FROM accounts WHERE username = $1 OR email = $2',
      [input.username, input.email],
    );
    if ((existing.rowCount ?? 0) > 0) {
      return { action: 'result', result: 'registration_rejected' };
    }
    const accountId = randomUUID();
    const proof = createProofCode();
    try {
      await client.query(
        `INSERT INTO accounts (id, username, email, password_hash, nickname, timezone)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          accountId,
          input.username,
          input.email,
          await hashPassword(input.password),
          storedNickname(input.nickname),
          input.timezone,
        ],
      );
      await client.query(
        `INSERT INTO proofs (id, account_id, purpose, code_hash, sent_at)
         VALUES ($1, $2, 'verification', $3, NOW(3))`,
        [randomUUID(), accountId, proof.codeHash],
      );
    } catch (error) {
      if (isUniqueViolation(error)) {
        return { action: 'result', result: 'registration_rejected' };
      }
      throw error;
    }
    return { action: 'send', message: { to: input.email, code: proof.code } };
  } finally {
    await releaseNamedLock(client, usernameLockName(input.username));
  }
}

async function prepareResend(
  client: PoolClient,
  input: { email: string; password: string },
): Promise<PreparedSend> {
  const found = await client.query<{
    id: string;
    password_hash: string;
    verified_at: Date | null;
  }>('SELECT id, password_hash, verified_at FROM accounts WHERE email = $1 FOR UPDATE', [
    input.email,
  ]);
  const account = found.rows[0];
  if (
    account === undefined ||
    account.verified_at !== null ||
    !(await passwordMatches(input.password, account.password_hash))
  ) {
    return { action: 'result', result: 'registration_rejected' };
  }
  const current = await client.query<{ id: string; sent_at: Date }>(
    `SELECT id, sent_at FROM proofs
     WHERE account_id = $1 AND purpose = 'verification' AND used_at IS NULL AND superseded_at IS NULL
     FOR UPDATE`,
    [account.id],
  );
  const proofRow = current.rows[0];
  if (proofRow === undefined) {
    return { action: 'result', result: 'registration_rejected' };
  }
  if (!verificationResendReady(new Date(proofRow.sent_at), new Date())) {
    return { action: 'result', result: 'verification_rejected' };
  }
  await client.query('UPDATE proofs SET superseded_at = NOW(3) WHERE id = $1', [proofRow.id]);
  const proof = createProofCode();
  await client.query(
    `INSERT INTO proofs (id, account_id, purpose, code_hash, sent_at)
     VALUES ($1, $2, 'verification', $3, NOW(3))`,
    [randomUUID(), account.id, proof.codeHash],
  );
  return { action: 'send', message: { to: input.email, code: proof.code } };
}

function parseResend(body: unknown): { email: string; password: string } | undefined {
  if (typeof body !== 'object' || body === null) {
    return undefined;
  }
  const record = body as Record<string, unknown>;
  if (typeof record.email !== 'string' || typeof record.password !== 'string') {
    return undefined;
  }
  return { email: record.email, password: record.password };
}

function parseRegistration(body: unknown): RegistrationInput | undefined {
  if (typeof body !== 'object' || body === null) {
    return undefined;
  }
  const record = body as Record<string, unknown>;
  if (
    typeof record.username !== 'string' ||
    typeof record.email !== 'string' ||
    typeof record.password !== 'string' ||
    typeof record.timezone !== 'string'
  ) {
    return undefined;
  }
  if (record.nickname !== undefined && typeof record.nickname !== 'string') {
    return undefined;
  }
  return {
    username: record.username,
    email: record.email,
    password: record.password,
    timezone: record.timezone,
    ...(typeof record.nickname === 'string' ? { nickname: record.nickname } : {}),
  };
}

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505';
}
