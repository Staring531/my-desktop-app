'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { onProfileChanged, sendJson, type ApiBody } from '../lib/api';
import { currentLanguage, setLanguage, subscribeLanguage, t, type Language } from '../lib/i18n';

const UNSIGNED = [
  ['/register', 'Register'],
  ['/register/cancel', 'Cancel registration'],
  ['/login', 'Log in'],
  ['/recovery', 'Start recovery'],
  ['/recovery/complete', 'Complete recovery'],
] as const;

type PageProps = {
  title: string;
  subtitle?: string;
  links?: ReactNode;
  children: ReactNode;
  variant?: 'workspace' | 'auth';
};

function useLanguage(): Language {
  const [language, setLanguageState] = useState<Language>(() => currentLanguage());
  useEffect(() => subscribeLanguage(() => setLanguageState(currentLanguage())), []);
  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [language]);
  return language;
}

export function Page({ title, subtitle, links, children, variant = 'workspace' }: PageProps) {
  const language = useLanguage();
  if (variant === 'auth') {
    return (
      <div className="auth-shell">
        <aside className="auth-aside" aria-label="Personal Time">
          <a className="brand-lockup" href="/login">
            <span className="brand-mark" aria-hidden="true">
              PT
            </span>
            <span className="brand-copy">
              <strong>Personal Time</strong>
              <small>{t('MAKE TIME YOURS')}</small>
            </span>
          </a>
          <div className="auth-message">
            <p className="eyebrow">{t('PERSONAL TIME MANAGEMENT')}</p>
            <h2>{t('Make room for what matters.')}</h2>
            <p>
              {t(
                'Bring your plans into focus. Keep your time organized, your priorities clear, and your calendar yours.',
              )}
            </p>
            <div className="auth-art" aria-hidden="true">
              <div className="auth-art-card">
                <div className="auth-art-top">
                  <span>{t('Your time')}</span>
                  <span className="auth-art-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
                <div className="auth-art-line" />
                <div className="auth-art-line" />
              </div>
            </div>
          </div>
          <p className="auth-aside-foot">{t('A more intentional way to plan your day.')}</p>
        </aside>
        <main className="auth-main" aria-labelledby="page-title">
          <div className="auth-card">
            <p className="auth-welcome">{t('PERSONAL TIME MANAGEMENT')}</p>
            <header className="auth-heading">
              <h1 id="page-title">{t(title)}</h1>
              {subtitle ? <p>{t(subtitle)}</p> : null}
            </header>
            <div className="auth-body" key={language}>
              {children}
            </div>
            {links ? (
              <div className="auth-links-wrap" key={`${language}-links`}>
                {links}
              </div>
            ) : null}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="workspace-shell">
      <aside className="sidebar">
        <a className="brand-lockup" href="/calendar">
          <span className="brand-mark" aria-hidden="true">
            PT
          </span>
          <span className="brand-copy">
            <strong>Personal Time</strong>
            <small>{t('YOUR PERSONAL SPACE')}</small>
          </span>
        </a>
        <p className="nav-kicker">{t('Workspace')}</p>
        <div key={`${language}-links`}>{links}</div>
        <div className="sidebar-footer">
          <ProfilePanel />
        </div>
      </aside>
      <main className="main-area" aria-labelledby="page-title">
        <header className="page-header">
          <div className="page-heading-copy">
            <p className="eyebrow">{t('PERSONAL TIME MANAGEMENT')}</p>
            <h1 id="page-title">{t(title)}</h1>
            {subtitle ? <p className="page-subtitle">{t(subtitle)}</p> : null}
          </div>
        </header>
        <div className="page-content" key={language}>
          {children}
        </div>
      </main>
    </div>
  );
}

export function UnsignedLinks({ active }: { active?: string }) {
  return (
    <>
      <p className="auth-links-label">{t('Account options')}</p>
      <nav className="auth-links" aria-label="Account navigation">
        {UNSIGNED.map(([href, label]) => (
          <a
            className={href === active ? 'auth-link is-active' : 'auth-link'}
            href={href}
            key={href}
            aria-current={href === active ? 'page' : undefined}
          >
            {t(label)}
          </a>
        ))}
      </nav>
    </>
  );
}

function NavigationIcon({ name }: { name: 'calendar' | 'search' | 'new' | 'account' }) {
  return (
    <span className="nav-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {name === 'calendar' ? (
          <>
            <rect x="3.5" y="5" width="17" height="16" rx="2" />
            <path d="M8 3v4M16 3v4M3.5 10h17" />
          </>
        ) : null}
        {name === 'search' ? (
          <>
            <circle cx="11" cy="11" r="6" />
            <path d="M16 16l4.5 4.5" />
          </>
        ) : null}
        {name === 'new' ? <path d="M12 5v14M5 12h14" /> : null}
        {name === 'account' ? (
          <>
            <circle cx="12" cy="8" r="3.5" />
            <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
          </>
        ) : null}
      </svg>
    </span>
  );
}

function NavItem({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: 'calendar' | 'search' | 'new' | 'account';
  active?: boolean | undefined;
}) {
  return (
    <a
      className={active ? 'nav-link is-active' : 'nav-link'}
      href={href}
      aria-current={active ? 'page' : undefined}
    >
      <NavigationIcon name={icon} />
      <span>{t(label)}</span>
    </a>
  );
}

function WorkspaceLinks({
  current,
  label,
}: {
  current?: 'calendar' | 'search' | 'new' | 'account';
  label: string;
}) {
  return (
    <nav className="primary-nav" aria-label={label}>
      <NavItem href="/calendar" label="Calendar" icon="calendar" active={current === 'calendar'} />
      <NavItem href="/search" label="Search" icon="search" active={current === 'search'} />
      <NavItem href="/events/new" label="New event" icon="new" active={current === 'new'} />
      <NavItem href="/account" label="Account" icon="account" active={current === 'account'} />
    </nav>
  );
}

export function CalendarLinks() {
  return <WorkspaceLinks current="calendar" label="Calendar navigation" />;
}

export function SearchLinks() {
  return <WorkspaceLinks current="search" label="Search navigation" />;
}

export function UsernameLinks() {
  return <WorkspaceLinks label="Calendar navigation" />;
}

export function EventLinks({ active }: { active?: boolean }) {
  return active ? (
    <WorkspaceLinks current="new" label="Event navigation" />
  ) : (
    <WorkspaceLinks label="Event navigation" />
  );
}

export function AccountLinks() {
  return <WorkspaceLinks current="account" label="Account navigation" />;
}

export function TextField({
  label,
  value,
  onChange,
  type = 'text',
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'password' | 'datetime-local' | 'date';
  multiline?: boolean;
}) {
  return (
    <label className="field">
      <span>{t(label)}</span>
      {multiline ? (
        <textarea
          className="field-control"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          className="field-control"
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

const TYPEAHEAD_RESET_MS = 500;

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const typed = useRef({ text: '', at: 0 });
  const optionId = (index: number) => `${listId}-${index}`;

  useEffect(() => {
    if (open) {
      document.getElementById(`${listId}-${active}`)?.scrollIntoView?.({ block: 'nearest' });
    }
  }, [open, active, listId]);

  function show() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(index: number) {
    const option = options[index];
    if (option !== undefined) {
      onChange(option);
    }
    setOpen(false);
  }

  function match(key: string): number | undefined {
    const now = Date.now();
    const text = now - typed.current.at > TYPEAHEAD_RESET_MS ? key : typed.current.text + key;
    typed.current = { text, at: now };
    const wanted = text.toLowerCase();
    const from = open ? active : Math.max(0, options.indexOf(value));
    const start = text.length === 1 ? from + 1 : from;
    for (let step = 0; step < options.length; step += 1) {
      const index = (start + step) % options.length;
      if (options[index]?.toLowerCase().startsWith(wanted)) {
        return index;
      }
    }
    return undefined;
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        if (!open) {
          show();
          return;
        }
        const step = event.key === 'ArrowDown' ? 1 : -1;
        setActive(Math.min(last, Math.max(0, active + step)));
        return;
      }
      case 'Home':
      case 'End':
        if (open) {
          event.preventDefault();
          setActive(event.key === 'Home' ? 0 : last);
        }
        return;
      case 'Enter':
        event.preventDefault();
        if (open) {
          choose(active);
        } else {
          event.currentTarget.form?.requestSubmit();
        }
        return;
      case ' ':
        event.preventDefault();
        if (open) {
          choose(active);
        } else {
          show();
        }
        return;
      case 'Escape':
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        return;
      case 'Tab':
        setOpen(false);
        return;
      default: {
        if (event.key.length !== 1 || event.altKey || event.ctrlKey || event.metaKey) {
          return;
        }
        const index = match(event.key);
        if (index === undefined) {
          return;
        }
        if (open) {
          setActive(index);
        } else {
          choose(index);
        }
      }
    }
  }

  return (
    <div className="field select-field">
      <span id={labelId}>{t(label)}</span>
      <button
        type="button"
        role="combobox"
        className="field-control select-control"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onKeyUp={(event) => {
          if (event.key === ' ') {
            event.preventDefault();
          }
        }}
        onBlur={() => setOpen(false)}
      >
        <span className="select-value">{value}</span>
        <svg className="select-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d={open ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
        </svg>
      </button>
      <ul
        className="select-menu"
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        hidden={!open}
      >
        {options.map((option, index) => (
          <li
            key={option}
            id={optionId(index)}
            role="option"
            aria-selected={option === value}
            className={index === active ? 'select-option is-active' : 'select-option'}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => choose(index)}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CommandButton({
  variant,
  children,
  type = 'button',
  onClick,
  className,
  disabled = false,
}: {
  variant: 'primary' | 'quiet';
  children: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      className={className ? `${variant} ${className}` : variant}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {t(children.trim())}
    </button>
  );
}

export function Result({ phase, body }: { phase: 'idle' | 'waiting' | 'done'; body?: ApiBody }) {
  if (phase === 'waiting') {
    return (
      <p className="waiting" role="status" aria-live="polite">
        {t('waiting')}
      </p>
    );
  }
  if (phase !== 'done' || body === undefined) {
    return null;
  }
  return (
    <div
      className={body.result === 'ok' ? 'result result--ok' : 'result'}
      role="alert"
      aria-live="assertive"
    >
      <div className="result-header">
        <span className="result-mark" aria-hidden="true">
          {body.result === 'ok' ? '✓' : '!'}
        </span>
        <p>{t(body.result)}</p>
      </div>
      {body.monthTypes || body.missingDates || body.conflicts || body.continuesAfterWindow ? (
        <div className="result-body">
          {body.monthTypes?.map((month) => (
            <p key={month}>{month}</p>
          ))}
          {body.missingDates?.map((date) => (
            <p key={date}>{date}</p>
          ))}
          {body.conflicts?.map((conflict) => (
            <div className="row" key={`${conflict.title}-${conflict.start}-${conflict.end}`}>
              <p>{conflict.title}</p>
              <p className="meta">{conflict.start}</p>
              <p className="meta">{conflict.end}</p>
            </div>
          ))}
          {body.continuesAfterWindow === true ? (
            <p className="continuation">{t('The repetition continues after 90 days.')}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function ProfileIcon({ name }: { name: 'settings' | 'logout' | 'language' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === 'settings' ? (
        <>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6" />
        </>
      ) : null}
      {name === 'logout' ? (
        <>
          <path d="M10 7V5.5A1.5 1.5 0 0 1 11.5 4h6A1.5 1.5 0 0 1 19 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 10 18.5V17" />
          <path d="M13 12H4M7 9l-3 3 3 3" />
        </>
      ) : null}
      {name === 'language' ? (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4c2.4 2.6 2.4 13.4 0 16M12 4c-2.4 2.6-2.4 13.4 0 16" />
        </>
      ) : null}
    </svg>
  );
}

function ProfilePanel() {
  const [nickname, setNickname] = useState<string | null>(null);
  const [email, setEmail] = useState<string | undefined>(undefined);
  const [timezone, setTimezone] = useState<string | undefined>(undefined);

  useEffect(() => {
    let active = true;
    async function load() {
      const body = await sendJson('/api/account', 'GET');
      if (
        !active ||
        body.result !== 'ok' ||
        body.email === undefined ||
        body.timezone === undefined
      ) {
        return;
      }
      setNickname(body.nickname ?? null);
      setEmail(body.email);
      setTimezone(body.timezone);
    }
    void load();
    const stop = onProfileChanged(() => {
      void load();
    });
    return () => {
      active = false;
      stop();
    };
  }, []);

  async function logout() {
    const body = await sendJson('/api/sessions/current', 'DELETE');
    if (body.result === 'ok' || body.result === 'logged_out') {
      window.location.assign('/login');
    }
  }

  const signedIn = email !== undefined && timezone !== undefined;
  const at = email?.indexOf('@') ?? -1;
  const name =
    !signedIn || email === undefined
      ? ''
      : nickname === null || nickname === ''
        ? email.slice(0, at)
        : nickname;

  return (
    <div className="sidebar-profile">
      {signedIn ? (
        <div className="sidebar-profile-copy">
          <strong>{name}</strong>
          <span>{timezone}</span>
        </div>
      ) : null}
      <div className="sidebar-profile-actions">
        {signedIn ? (
          <>
            <a href="/account" aria-label={t('Settings')}>
              <ProfileIcon name="settings" />
            </a>
            <button type="button" aria-label={t('Log out')} onClick={() => void logout()}>
              <ProfileIcon name="logout" />
            </button>
          </>
        ) : null}
        <button
          type="button"
          aria-label={t('Language')}
          onClick={() => setLanguage(currentLanguage() === 'zh' ? 'en' : 'zh')}
        >
          <ProfileIcon name="language" />
        </button>
      </div>
    </div>
  );
}
