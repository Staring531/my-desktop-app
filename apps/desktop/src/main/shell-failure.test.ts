import { describe, expect, it } from 'vitest';
import { SHELL_FAILURE_STATEMENT, shellFailureDataUrl } from './shell-failure.js';

describe('shell failure Soft Signal surface', () => {
  it('exposes the TD shell sentence and Soft Signal structure without an API result name', () => {
    const url = shellFailureDataUrl();
    expect(url.startsWith('data:text/html')).toBe(true);
    const html = decodeURIComponent(url.replace(/^data:text\/html;charset=utf-8,/, ''));
    expect(html).toContain(SHELL_FAILURE_STATEMENT);
    expect(html).toContain('role="main"');
    expect(html).toContain('aria-label="Shell failure"');
    expect(html).toContain('h1 class="statement"');
    expect(html).toContain('ptd-c01');
    expect(html).toContain('ptd-c02');
    expect(html).toContain('ptd-c03');
    expect(html).toContain('--semantic-color-canvas-start: #e8eef4');
    expect(html).not.toContain('login_rejected');
    expect(html).not.toContain('operation_failed');
    expect(html).not.toContain('window.desktop');
  });
});
