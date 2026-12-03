import { describe, expect, it } from 'vitest';
import {
  DEFAULT_WEBSITE_ORIGIN,
  isSameWebsiteOrigin,
  resolveWebsiteOrigin,
} from './website-origin.js';

describe('resolveWebsiteOrigin', () => {
  it('accepts absolute http and https origins with a host', () => {
    expect(resolveWebsiteOrigin('http://127.0.0.1:3000')).toBe('http://127.0.0.1:3000');
    expect(resolveWebsiteOrigin('https://example.com/path')).toBe('https://example.com');
    expect(resolveWebsiteOrigin('http://localhost:3000/login')).toBe('http://localhost:3000');
  });

  it('uses the default for absent, empty, file, host-less, and other schemes', () => {
    expect(resolveWebsiteOrigin(undefined)).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('')).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('   ')).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('file:///tmp/index.html')).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('http:///')).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('ftp://example.com')).toBe(DEFAULT_WEBSITE_ORIGIN);
    expect(resolveWebsiteOrigin('not-a-url')).toBe(DEFAULT_WEBSITE_ORIGIN);
  });

  it('does not retain an invalid value as the load target', () => {
    const invalid = 'file:///etc/passwd';
    expect(resolveWebsiteOrigin(invalid)).not.toBe(invalid);
    expect(resolveWebsiteOrigin(invalid)).toBe(DEFAULT_WEBSITE_ORIGIN);
  });
});

describe('isSameWebsiteOrigin', () => {
  it('compares origins only', () => {
    expect(isSameWebsiteOrigin('http://127.0.0.1:3000/login', 'http://127.0.0.1:3000')).toBe(
      true,
    );
    expect(isSameWebsiteOrigin('https://evil.example/', 'http://127.0.0.1:3000')).toBe(false);
    expect(isSameWebsiteOrigin('not-a-url', 'http://127.0.0.1:3000')).toBe(false);
  });
});
