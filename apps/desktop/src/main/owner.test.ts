import { describe, expect, it } from 'vitest';
import { startOwner } from './owner.js';

describe('personal-time single instance', () => {
  it('exits without beginning when the lock is not acquired', () => {
    const calls: string[] = [];
    startOwner({
      requestLock: () => {
        calls.push('lock');
        return false;
      },
      onSecondInstance: () => calls.push('second'),
      quit: () => calls.push('quit'),
      whenReady: () => calls.push('ready'),
      onActivate: () => undefined,
      onAllClosed: () => undefined,
      platform: 'darwin',
      begin: () => {
        calls.push('begin');
        return {
          openWindow: () => calls.push('open'),
          focusExisting: () => calls.push('focus'),
          windowCount: () => 0,
        };
      },
    });
    expect(calls).toEqual(['lock', 'quit']);
  });

  it('takes the lock before begin and focuses the existing window on second-instance', () => {
    const calls: string[] = [];
    let second: (() => void) | undefined;
    startOwner({
      requestLock: () => {
        calls.push('lock');
        return true;
      },
      onSecondInstance: (handler) => {
        second = handler;
      },
      quit: () => calls.push('quit'),
      whenReady: (start) => start(),
      onActivate: () => undefined,
      onAllClosed: () => undefined,
      platform: 'linux',
      begin: () => {
        calls.push('begin');
        return {
          openWindow: () => calls.push('open'),
          focusExisting: () => calls.push('focus'),
          windowCount: () => 1,
        };
      },
    });
    expect(calls.indexOf('lock')).toBeLessThan(calls.indexOf('begin'));
    expect(calls).toContain('open');
    second?.();
    expect(calls).toContain('focus');
    expect(calls).not.toContain('quit');
  });

  it('opens a window on activate when none are open', () => {
    const calls: string[] = [];
    let activate: (() => void) | undefined;
    let count = 0;
    startOwner({
      requestLock: () => true,
      onSecondInstance: () => undefined,
      quit: () => calls.push('quit'),
      whenReady: (start) => start(),
      onActivate: (handler) => {
        activate = handler;
      },
      onAllClosed: () => undefined,
      platform: 'darwin',
      begin: () => ({
        openWindow: () => {
          calls.push('open');
          count += 1;
        },
        focusExisting: () => calls.push('focus'),
        windowCount: () => count,
      }),
    });
    expect(calls.filter((c) => c === 'open')).toHaveLength(1);
    count = 0;
    activate?.();
    expect(calls.filter((c) => c === 'open')).toHaveLength(2);
  });

  it('quits on all-closed when not darwin', () => {
    const calls: string[] = [];
    let allClosed: (() => void) | undefined;
    startOwner({
      requestLock: () => true,
      onSecondInstance: () => undefined,
      quit: () => calls.push('quit'),
      whenReady: (start) => start(),
      onActivate: () => undefined,
      onAllClosed: (handler) => {
        allClosed = handler;
      },
      platform: 'linux',
      begin: () => ({
        openWindow: () => undefined,
        focusExisting: () => undefined,
        windowCount: () => 0,
      }),
    });
    allClosed?.();
    expect(calls).toEqual(['quit']);
  });

  it('keeps the process on all-closed on darwin', () => {
    const calls: string[] = [];
    let allClosed: (() => void) | undefined;
    startOwner({
      requestLock: () => true,
      onSecondInstance: () => undefined,
      quit: () => calls.push('quit'),
      whenReady: (start) => start(),
      onActivate: () => undefined,
      onAllClosed: (handler) => {
        allClosed = handler;
      },
      platform: 'darwin',
      begin: () => ({
        openWindow: () => undefined,
        focusExisting: () => undefined,
        windowCount: () => 0,
      }),
    });
    allClosed?.();
    expect(calls).toEqual([]);
  });
});
