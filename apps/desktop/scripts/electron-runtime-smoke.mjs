/**
 * Personal Time desktop runtime smoke (PTD-007 / PTD-010).
 * Starts a tiny HTTP origin, launches Electron with WEBSITE_ORIGIN, asserts
 * loaded origin, undefined window.desktop, Soft Signal failure when origin is down,
 * and second-instance exit when the lock is held.
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdtemp, rm } from 'node:fs/promises';
import net from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const electron = createRequire(import.meta.url)('electron');
const appDir = fileURLToPath(new URL('../', import.meta.url));
const timeoutMs = 25_000;
let logs = '';

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') return reject(new Error('No free port'));
      const selected = address.port;
      server.close((error) => (error ? reject(error) : resolve(selected)));
    });
  });
}

function startFixtureOrigin(port) {
  const server = createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(
      `<!DOCTYPE html><html><head><title>fixture</title></head><body><h1>Personal Time fixture</h1><p id="path">${req.url}</p></body></html>`,
    );
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

function launch(dataDir, debugPort, env = {}) {
  const args = [
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    '--remote-allow-origins=*',
  ];
  if (debugPort !== undefined) args.push(`--remote-debugging-port=${debugPort}`);
  args.push(appDir);
  const child = spawn(electron, args, {
    cwd: appDir,
    env: {
      ...process.env,
      DESKTOP_E2E_USER_DATA_DIR: dataDir,
      ELECTRON_ENABLE_LOGGING: '1',
      ...env,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.setEncoding('utf8').on('data', (chunk) => {
    logs += chunk;
  });
  child.stderr.setEncoding('utf8').on('data', (chunk) => {
    logs += chunk;
  });
  return child;
}

async function listTargets(debugPort) {
  const response = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
  if (!response.ok) throw new Error(`CDP HTTP ${response.status}`);
  return response.json();
}

async function waitPage(debugPort) {
  const until = Date.now() + timeoutMs;
  while (Date.now() < until) {
    try {
      const targets = await listTargets(debugPort);
      const page = targets.find((item) => item.type === 'page' && item.webSocketDebuggerUrl);
      if (page) return page;
    } catch {
      /* waiting */
    }
    await delay(100);
  }
  throw new Error('Timed out waiting for Electron page');
}

function connectCdp(url) {
  if (typeof WebSocket === 'undefined') throw new Error('Node WebSocket API is unavailable');
  const socket = new WebSocket(url);
  const pending = new Map();
  let sequence = 0;
  const ready = new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', () => reject(new Error('CDP connection failed')), {
      once: true,
    });
  });
  socket.addEventListener('message', (event) => {
    let message;
    try {
      message = JSON.parse(String(event.data));
    } catch {
      return;
    }
    const item = pending.get(message.id);
    if (!item) return;
    pending.delete(message.id);
    clearTimeout(item.timer);
    message.error
      ? item.reject(new Error(message.error.message ?? 'CDP error'))
      : item.resolve(message.result);
  });
  return {
    ready,
    send(method, params = {}) {
      const id = ++sequence;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error('CDP command timed out: ' + method));
        }, 8_000);
        pending.set(id, { resolve, reject, timer });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
    async eval(expression) {
      const response = await this.send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true,
      });
      if (response.exceptionDetails)
        throw new Error(response.exceptionDetails.text ?? 'Renderer evaluation failed');
      return response.result?.value;
    },
    close() {
      try {
        socket.close();
      } catch {
        /* already closed */
      }
    },
  };
}

async function until(check, description) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try {
      const result = await check();
      if (result) return result;
    } catch {
      /* loading */
    }
    await delay(100);
  }
  throw new Error('Timed out: ' + description);
}

async function stop(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  child.kill('SIGTERM');
  await Promise.race([
    new Promise((resolve) => child.once('exit', resolve)),
    delay(6_000).then(() => child.kill('SIGKILL')),
  ]);
}

async function waitExit(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  await Promise.race([
    new Promise((resolve) => child.once('exit', resolve)),
    delay(timeoutMs).then(() => {
      throw new Error('Duplicate instance did not exit after losing the lock');
    }),
  ]);
}

const dataDir = await mkdtemp(join(tmpdir(), 'desktop-pt-e2e-'));
let fixture;
let first;
let duplicate;
let failureApp;
let primaryPage;
let failurePage;

try {
  const sitePort = await freePort();
  const origin = `http://127.0.0.1:${sitePort}`;
  fixture = await startFixtureOrigin(sitePort);

  const debugPort = await freePort();
  first = launch(dataDir, debugPort, { WEBSITE_ORIGIN: origin });
  const firstTarget = await waitPage(debugPort);
  primaryPage = connectCdp(firstTarget.webSocketDebuggerUrl);
  await primaryPage.ready;
  await primaryPage.send('Runtime.enable');

  await until(
    () =>
      primaryPage.eval(
        `location.origin === ${JSON.stringify(origin)} && document.querySelector('h1')?.textContent.trim() === 'Personal Time fixture'`,
      ),
    'website origin loaded',
  );

  assert.equal(
    await primaryPage.eval(`typeof window.desktop`),
    'undefined',
    'window.desktop must be undefined',
  );

  duplicate = launch(dataDir, undefined, { WEBSITE_ORIGIN: origin });
  await waitExit(duplicate);
  duplicate = undefined;

  await stop(first);
  first = undefined;
  primaryPage.close();
  primaryPage = undefined;
  fixture.close();
  fixture = undefined;

  const deadOrigin = `http://127.0.0.1:${await freePort()}`;
  const failureDebug = await freePort();
  const failureData = await mkdtemp(join(tmpdir(), 'desktop-pt-fail-'));
  failureApp = launch(failureData, failureDebug, { WEBSITE_ORIGIN: deadOrigin });
  const failureTarget = await waitPage(failureDebug);
  failurePage = connectCdp(failureTarget.webSocketDebuggerUrl);
  await failurePage.ready;
  await failurePage.send('Runtime.enable');

  await until(
    () =>
      failurePage.eval(
        `document.querySelector('h1.statement')?.textContent.trim() === 'The website could not be opened.'`,
      ),
    'Soft Signal shell failure',
  );
  assert.equal(await failurePage.eval(`typeof window.desktop`), 'undefined');
  assert.equal(
    await failurePage.eval(`document.body.textContent.includes('login_rejected')`),
    false,
  );

  console.log('personal-time desktop runtime smoke passed');
} catch (error) {
  console.error(error);
  console.error(logs);
  process.exitCode = 1;
} finally {
  failurePage?.close();
  primaryPage?.close();
  await stop(failureApp);
  await stop(duplicate);
  await stop(first);
  if (fixture) await new Promise((resolve) => fixture.close(resolve));
  await rm(dataDir, { recursive: true, force: true });
}
