import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ApiBody } from '../lib/api';
import { resetLanguage } from '../lib/i18n';
import { SearchForm } from './search-form';
import { SearchPage } from './signed';

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetLanguage();
  vi.unstubAllGlobals();
});

describe('search page', () => {
  it('sends q without trimming and renders username hits', async () => {
    const user = userEvent.setup();
    const seen: unknown[] = [];
    stub((url) => {
      seen.push(url);
      return {
        result: 'ok',
        accounts: [{ username: 'studio', nickname: 'Sam' }],
      };
    });
    render(<SearchForm />);
    await user.type(screen.getByLabelText('q'), ' Sam ');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByRole('link', { name: /studio/ })).toBeTruthy();
    expect(screen.getByText('Sam')).toBeTruthy();
    expect(screen.queryByText(/@/)).toBeNull();
    expect(seen).toContain('/api/search?q=%20Sam%20');
    expect(screen.getByRole('link', { name: /studio/ }).getAttribute('href')).toBe('/u/studio');
  });

  it('shows an empty list without a retirement sentence', async () => {
    const user = userEvent.setup();
    stub(() => ({ result: 'ok', accounts: [] }));
    render(<SearchForm />);
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByText('ok')).toBeTruthy();
    expect(screen.queryByRole('link', { name: /studio/ })).toBeNull();
    expect(screen.queryByText(/retir/i)).toBeNull();
  });

  it('uses the existing logged-out result', async () => {
    stub(() => ({ result: 'logged_out' }));
    render(<SearchPage onOk={() => undefined} />);
    expect(await screen.findByRole('button', { name: 'Log in' })).toBeTruthy();
    expect(screen.queryByLabelText('q')).toBeNull();
  });

  it('does not import CalendarForm or call GET /api/calendar from the search page source', () => {
    const source = readFileSync(join(process.cwd(), 'components', 'search-form.tsx'), 'utf8');
    expect(source).not.toContain('CalendarForm');
    expect(source).not.toContain('/api/calendar');
  });
});

function stub(reply: (url: string) => ApiBody) {
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string) => Promise.resolve({ json: () => Promise.resolve(reply(String(url))) })),
  );
}
