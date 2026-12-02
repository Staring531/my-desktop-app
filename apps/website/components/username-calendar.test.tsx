import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ApiBody } from '../lib/api';
import { resetLanguage } from '../lib/i18n';
import { UsernameCalendar } from './username-calendar';

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetLanguage();
  vi.unstubAllGlobals();
});

describe('username calendar page', () => {
  it('loads visitor rows from the username route without a client overlap filter', async () => {
    const user = userEvent.setup();
    const seen: unknown[] = [];
    stub((url) => {
      seen.push(url);
      return {
        result: 'ok',
        timezone: 'Asia/Tokyo',
        owner: false,
        occurrences: [
          {
            id: 'public-1',
            state: 'scheduled',
            visibility: 'public',
            title: 'Open studio',
            location: '',
            description: 'Notes',
            displayName: 'studio',
            username: 'studio',
            nickname: 'Sam',
            date: '2026-03-01',
            start: '2026-03-02T04:00:00.000Z',
            end: '2026-03-02T05:00:00.000Z',
          },
        ],
      };
    });
    render(<UsernameCalendar username="studio" />);
    fireEvent.change(screen.getByLabelText('From'), { target: { value: '2026-03-02' } });
    fireEvent.change(screen.getByLabelText('To'), { target: { value: '2026-03-02' } });
    await user.click(screen.getByRole('button', { name: 'Show range' }));
    expect(await screen.findByText('Open studio')).toBeTruthy();
    expect(screen.getByText(/timezone/)).toBeTruthy();
    expect(screen.getByText(/Asia\/Tokyo/)).toBeTruthy();
    expect(screen.queryByText('location')).toBeNull();
    expect(screen.queryByRole('link', { name: 'Event' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Submit choice' })).toBeNull();
    expect(seen).toContain('/api/calendars/studio?from=2026-03-02&to=2026-03-02');
    expect(seen.some((url) => String(url).includes('/api/calendar?'))).toBe(false);
  });

  it('shows owner choice and S-08 links from the username-route body', async () => {
    const user = userEvent.setup();
    const seen: Array<{ url: string; init?: RequestInit | undefined }> = [];
    stub((url, init) => {
      seen.push({ url, ...(init === undefined ? {} : { init }) });
      if (String(url).includes('/choices')) {
        return { result: 'ok' };
      }
      return {
        result: 'ok',
        timezone: 'America/New_York',
        owner: true,
        occurrences: [
          {
            id: 'choice-1',
            state: 'choice_required',
            visibility: 'public',
            title: 'Doubled',
            location: 'Hall',
            description: '',
            displayName: 'studio',
            username: 'studio',
            nickname: null,
            date: '2026-11-01',
            instants: ['2026-11-01T05:00:00.000Z', '2026-11-01T06:00:00.000Z'],
          },
          {
            id: 'series-1',
            state: 'scheduled',
            visibility: 'private',
            title: 'Weekly',
            location: '',
            description: '',
            displayName: 'studio',
            username: 'studio',
            nickname: null,
            date: '2026-03-02',
            start: '2026-03-02T15:00:00.000Z',
            end: '2026-03-02T16:00:00.000Z',
            originalStart: '2026-03-02T15:00:00.000Z',
          },
        ],
      };
    });
    render(<UsernameCalendar username="studio" />);
    fireEvent.change(screen.getByLabelText('From'), { target: { value: '2026-03-01' } });
    fireEvent.change(screen.getByLabelText('To'), { target: { value: '2026-11-02' } });
    await user.click(screen.getByRole('button', { name: 'Show range' }));
    expect(await screen.findByText('Doubled')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Event' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Series' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'This occurrence' })).toBeTruthy();
    await user.click(screen.getAllByRole('radio')[0]!);
    await user.click(screen.getByRole('button', { name: 'Submit choice' }));
    await waitFor(() => {
      expect(seen.some((item) => item.url.includes('/api/events/choice-1/choices'))).toBe(true);
    });
  });

  it('does not import CalendarForm unchanged or call GET /api/calendar', () => {
    const source = readFileSync(join(process.cwd(), 'components', 'username-calendar.tsx'), 'utf8');
    const page = readFileSync(join(process.cwd(), 'app', 'u', '[username]', 'screen.tsx'), 'utf8');
    expect(source).not.toContain('CalendarForm');
    expect(source).not.toMatch(/\/api\/calendar(?!s)/);
    expect(source).not.toContain('overlaps(');
    expect(page).not.toContain('CalendarForm');
    expect(page).not.toMatch(/\/api\/calendar(?!s)/);
  });
});

function stub(reply: (url: string, init?: RequestInit) => ApiBody) {
  vi.stubGlobal(
    'fetch',
    vi.fn((url: string, init?: RequestInit) =>
      Promise.resolve({ json: () => Promise.resolve(reply(String(url), init)) }),
    ),
  );
}
