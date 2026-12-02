import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { INestApplication } from '@nestjs/common';
import type { Pool } from '../db/types';
import { createApplication } from '../app.module';
import { createMysqlTestContext } from '../db/test-mysql';
import type { MailPort, ProofMessage } from '../mail/protocol';

describe('GET /api/search', () => {
  const mail = new RecordingMail();
  let pool: Pool;
  let dispose: () => Promise<void> = async () => {};
  let app: INestApplication;
  let baseUrl = '';
  let riverCookie = '';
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
      throw new Error('search test server has no port');
    }
    baseUrl = `http://127.0.0.1:${address.port}`;
    originalInfo = console.info;
    console.info = (...args: unknown[]) => {
      lines.push(args.map(String).join(' '));
    };
    await verify(baseUrl, mail, 'river', 'river@example.com');
    await verify(baseUrl, mail, 'studio', 'studio@example.com');
    await verify(baseUrl, mail, 'sam-user', 'sam-user@example.com');
    riverCookie = await login(baseUrl, 'river@example.com');
    expect(await patchAccount(baseUrl, riverCookie, { nickname: ' Sam ' })).toEqual({
      status: 200,
      body: { result: 'ok' },
    });
    const studioCookie = await login(baseUrl, 'studio@example.com');
    expect(await patchAccount(baseUrl, studioCookie, { nickname: 'Sam' })).toEqual({
      status: 200,
      body: { result: 'ok' },
    });
  }, 120_000);

  afterAll(async () => {
    console.info = originalInfo;
    await app.close();
    await dispose();
  });

  it('returns a username hit even when another nickname equals that text', async () => {
    const response = await search(baseUrl, riverCookie, 'studio');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      result: 'ok',
      accounts: [{ username: 'studio', nickname: 'Sam' }],
    });
    const text = JSON.stringify(response.body);
    expect(text).not.toContain('@');
    expect(text).not.toContain('email');
  });

  it('finds a stored nickname Sam with q=Sam and nobody with q= Sam ', async () => {
    const hits = await search(baseUrl, riverCookie, 'Sam');
    expect(hits.status).toBe(200);
    expect(hits.body.result).toBe('ok');
    expect(hits.body.accounts?.map((row) => row.username).sort()).toEqual(['river', 'studio']);
    expect(hits.body.accounts?.every((row) => !('email' in row))).toBe(true);
    const miss = await search(baseUrl, riverCookie, ' Sam ');
    expect(miss).toEqual({ status: 200, body: { result: 'ok', accounts: [] } });
  });

  it('returns an empty list for empty, missing, all-space, unknown, and retired usernames', async () => {
    expect(await search(baseUrl, riverCookie, '')).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
    expect(await search(baseUrl, riverCookie)).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
    expect(await search(baseUrl, riverCookie, '   ')).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
    expect(await search(baseUrl, riverCookie, 'nobody-here')).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
    const goneCookie = await login(baseUrl, 'sam-user@example.com');
    expect(await removeAccount(baseUrl, goneCookie)).toEqual({
      status: 200,
      body: { result: 'ok' },
    });
    expect(await search(baseUrl, riverCookie, 'sam-user')).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
  });

  it('does not return an unverified registration', async () => {
    expect(
      await post(baseUrl, '/api/registrations', {
        username: 'pending',
        email: 'pending@example.com',
        password: 'secret-phrase',
        timezone: 'America/New_York',
      }),
    ).toEqual({ status: 200, body: { result: 'ok' } });
    expect(await search(baseUrl, riverCookie, 'pending')).toEqual({
      status: 200,
      body: { result: 'ok', accounts: [] },
    });
  });

  it('returns logged_out with no accounts for live, unknown, and retired usernames', async () => {
    const live = await search(baseUrl, undefined, 'river');
    const unknown = await search(baseUrl, undefined, 'missing-user');
    const retired = await search(baseUrl, undefined, 'sam-user');
    expect(live).toEqual(unknown);
    expect(unknown).toEqual(retired);
    expect(live).toEqual({ status: 401, body: { result: 'logged_out' } });
    expect(JSON.stringify(live.body)).not.toContain('accounts');
  });

  it('omits q, email, and nickname from the search log', () => {
    const searchLines = lines.filter((line) => line.includes('search-people'));
    expect(searchLines.length).toBeGreaterThan(0);
    const text = searchLines.join('\n');
    expect(text).not.toContain('q=');
    expect(text).not.toContain('river@example.com');
    expect(text).not.toContain('Sam');
    expect(text).toContain('search-people result=');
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

async function verify(baseUrl: string, mail: RecordingMail, username: string, email: string) {
  const before = mail.messages.length;
  expect(
    await post(baseUrl, '/api/registrations', {
      username,
      email,
      password: 'secret-phrase',
      timezone: 'America/New_York',
    }),
  ).toEqual({ status: 200, body: { result: 'ok' } });
  const code = mail.messages[before]?.code ?? '';
  expect(await post(baseUrl, '/api/registrations/verify', { code })).toEqual({
    status: 200,
    body: { result: 'ok' },
  });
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

async function search(baseUrl: string, cookie: string | undefined, q?: string) {
  const query = q === undefined ? '' : `?q=${encodeURIComponent(q)}`;
  const response = await fetch(`${baseUrl}/api/search${query}`, {
    headers: cookie === undefined ? {} : { cookie },
  });
  return {
    status: response.status,
    body: (await response.json()) as {
      result: string;
      accounts?: Array<{ username: string; nickname: string | null }>;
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

async function patchAccount(baseUrl: string, cookie: string, body: unknown) {
  const response = await fetch(`${baseUrl}/api/account`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: (await response.json()) as { result: string } };
}

async function removeAccount(baseUrl: string, cookie: string) {
  const response = await fetch(`${baseUrl}/api/account`, { method: 'DELETE', headers: { cookie } });
  return { status: response.status, body: (await response.json()) as { result: string } };
}
