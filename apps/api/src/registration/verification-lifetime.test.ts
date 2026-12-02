import { describe, expect, it } from 'vitest';
import { verificationProofCurrent, verificationResendReady } from './verification.service';

describe('verification proof lifetime', () => {
  const sent = new Date('2026-12-01T00:00:00.000Z');

  it('accepts a proof through 10 minutes and allows resend after 60 seconds', () => {
    expect(verificationProofCurrent(sent, new Date('2026-12-01T00:10:00.000Z'))).toBe(true);
    expect(verificationProofCurrent(sent, new Date('2026-12-01T00:10:00.001Z'))).toBe(false);
    expect(verificationResendReady(sent, new Date('2026-12-01T00:00:59.999Z'))).toBe(false);
    expect(verificationResendReady(sent, new Date('2026-12-01T00:01:00.000Z'))).toBe(true);
  });
});
