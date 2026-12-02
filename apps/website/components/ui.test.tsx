import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetLanguage, t } from '../lib/i18n';
import {
  AccountLinks,
  CalendarLinks,
  EventLinks,
  Page,
  Result,
  SelectField,
  TextField,
  UnsignedLinks,
} from './ui';

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetLanguage();
});

describe('shared website UI', () => {
  it('switches navigation and page content together', async () => {
    const user = userEvent.setup();
    render(
      <Page title="Account" links={<AccountLinks />}>
        <SampleCopy />
      </Page>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Account' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Calendar' })).toBeTruthy();
    expect(screen.getByText('Profile')).toBeTruthy();
    const language = screen.getByRole('button', { name: 'Language' });
    expect(language.textContent).toBe('');
    await user.click(language);
    expect(screen.getByRole('heading', { level: 1, name: '账号' })).toBeTruthy();
    expect(screen.getByRole('link', { name: '日历' })).toBeTruthy();
    expect(screen.getByText('资料')).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Calendar' })).toBeNull();
    expect(screen.queryByText('Profile')).toBeNull();
    await user.click(screen.getByRole('button', { name: '语言' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Account' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Calendar' })).toBeTruthy();
    expect(screen.getByText('Profile')).toBeTruthy();
  });

  it('exposes one labelled main landmark and page heading', () => {
    render(
      <Page title="Own Calendar">
        <p>Calendar content</p>
      </Page>,
    );

    expect(screen.getByRole('main', { name: 'Own Calendar' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1, name: 'Own Calendar' })).toBeTruthy();
  });

  it('gives unsigned and signed navigation distinct accessible names', () => {
    const { rerender } = render(<UnsignedLinks />);
    expect(screen.getByRole('navigation', { name: 'Account navigation' })).toBeTruthy();

    rerender(<CalendarLinks />);
    expect(screen.getByRole('navigation', { name: 'Calendar navigation' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Search' }).getAttribute('href')).toBe('/search');

    rerender(<EventLinks />);
    expect(screen.getByRole('navigation', { name: 'Event navigation' })).toBeTruthy();

    rerender(<AccountLinks />);
    expect(screen.getByRole('navigation', { name: 'Account navigation' })).toBeTruthy();
  });

  it('renders signed-in pages in the workspace shell', () => {
    render(
      <Page title="My calendar" links={<CalendarLinks />}>
        <p>Calendar content</p>
      </Page>,
    );

    expect(screen.getByRole('main', { name: 'My calendar' }).parentElement?.className).toBe(
      'workspace-shell',
    );
    expect(screen.getByRole('navigation', { name: 'Calendar navigation' })).toBeTruthy();
  });

  it('renders account entry pages in the split authentication shell', () => {
    render(
      <Page variant="auth" title="Create your account" links={<UnsignedLinks active="/register" />}>
        <p>Registration form</p>
      </Page>,
    );

    const main = screen.getByRole('main', { name: 'Create your account' });
    expect(main.closest('.auth-shell')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Make room for what matters.' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Register' }).getAttribute('aria-current')).toBe(
      'page',
    );
  });

  it('associates a visible field label with its control', () => {
    render(<TextField label="Email" value="" onChange={() => undefined} />);

    expect(screen.getByRole('textbox', { name: 'Email' })).toBeTruthy();
  });

  it('gives text and selection fields the same field-control box', () => {
    render(
      <>
        <TextField label="Nickname" value="" onChange={() => undefined} />
        <TextField label="Description" value="" onChange={() => undefined} multiline />
        <SelectField
          label="Timezone"
          value="Asia/Tokyo"
          options={zones}
          onChange={() => undefined}
        />
      </>,
    );

    for (const control of [
      screen.getByRole('textbox', { name: 'Nickname' }),
      screen.getByRole('textbox', { name: 'Description' }),
      screen.getByRole('combobox', { name: 'Timezone' }),
    ]) {
      expect(control.classList.contains('field-control')).toBe(true);
    }
  });

  it('opens the selection list in the page flow with the current value selected', async () => {
    const user = userEvent.setup();
    render(
      <SelectField
        label="Timezone"
        value="Asia/Tokyo"
        options={zones}
        onChange={() => undefined}
      />,
    );
    const control = screen.getByRole('combobox', { name: 'Timezone' });

    expect(control.textContent).toBe('Asia/Tokyo');
    expect(screen.queryByRole('listbox')).toBeNull();

    await user.click(control);

    expect(control.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('option', { name: 'Asia/Tokyo' }).getAttribute('aria-selected')).toBe(
      'true',
    );
  });

  it('chooses an option with the keyboard and leaves the value on Escape', () => {
    const onChange = vi.fn();
    render(<SelectField label="Timezone" value="Asia/Tokyo" options={zones} onChange={onChange} />);
    const control = screen.getByRole('combobox', { name: 'Timezone' });

    fireEvent.keyDown(control, { key: 'ArrowDown' });
    fireEvent.keyDown(control, { key: 'Escape' });
    expect(onChange).not.toHaveBeenCalled();
    expect(control.getAttribute('aria-expanded')).toBe('false');

    fireEvent.keyDown(control, { key: 'ArrowDown' });
    fireEvent.keyDown(control, { key: 'ArrowDown' });
    fireEvent.keyDown(control, { key: 'Enter' });
    expect(onChange).toHaveBeenLastCalledWith('Asia/Seoul');
    expect(control.getAttribute('aria-expanded')).toBe('false');

    fireEvent.keyDown(control, { key: 'e' });
    expect(onChange).toHaveBeenLastCalledWith('Europe/London');
  });

  it('chooses an option with the pointer', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SelectField label="Timezone" value="Asia/Tokyo" options={zones} onChange={onChange} />);

    await user.click(screen.getByRole('combobox', { name: 'Timezone' }));
    await user.click(screen.getByRole('option', { name: 'Asia/Shanghai' }));

    expect(onChange).toHaveBeenCalledWith('Asia/Shanghai');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('renders text entry and selection only through the field components', () => {
    const offenders = files(join(process.cwd(), 'app'))
      .concat(files(join(process.cwd(), 'components')))
      .filter((path) => !path.endsWith(join('components', 'ui.tsx')))
      .flatMap((path) => {
        const source = readFileSync(path, 'utf8');
        const raw = [...source.matchAll(/<(select|textarea)\b/g)].map((match) => match[0]);
        const inputs = [...source.matchAll(/<input\b([\s\S]{0,120})/g)]
          .filter((match) => !(match[1] ?? '').includes('type="radio"'))
          .map(() => '<input');
        return [...raw, ...inputs].map((tag) => `${path}: ${tag}`);
      });

    expect(offenders).toEqual([]);
  });

  it('announces pending feedback as a polite status', () => {
    render(<Result phase="waiting" />);

    expect(screen.getByRole('status').textContent).toBe('waiting');
  });

  it('announces command results through the shared alert region', () => {
    render(<Result phase="done" body={{ result: 'ok' }} />);

    expect(screen.getByRole('alert').textContent).toContain('ok');
  });
});

const zones = ['Asia/Shanghai', 'Asia/Tokyo', 'Asia/Seoul', 'Europe/London'];

function SampleCopy() {
  return <p>{t('Profile')}</p>;
}

function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      return files(path);
    }
    return /\.tsx?$/.test(entry.name) && !entry.name.includes('.test.') ? [path] : [];
  });
}
