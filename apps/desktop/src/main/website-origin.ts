/** Default when WEBSITE_ORIGIN is absent or invalid (TD-PT-4 / PTD-001). */
export const DEFAULT_WEBSITE_ORIGIN = 'http://127.0.0.1:3000';

/**
 * Resolve WEBSITE_ORIGIN to a loadable http(s) origin with a host.
 * Invalid or absent values resolve to DEFAULT_WEBSITE_ORIGIN and are not retained.
 */
export function resolveWebsiteOrigin(raw: string | undefined): string {
  if (raw === undefined) return DEFAULT_WEBSITE_ORIGIN;
  const trimmed = raw.trim();
  if (trimmed.length === 0) return DEFAULT_WEBSITE_ORIGIN;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return DEFAULT_WEBSITE_ORIGIN;
    if (!url.hostname) return DEFAULT_WEBSITE_ORIGIN;
    return url.origin;
  } catch {
    return DEFAULT_WEBSITE_ORIGIN;
  }
}

export function isSameWebsiteOrigin(candidate: string, allowedOrigin: string): boolean {
  try {
    return new URL(candidate).origin === allowedOrigin;
  } catch {
    return false;
  }
}
