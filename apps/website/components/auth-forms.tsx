'use client';

import { useEffect, useState } from 'react';
import { browserTimeZone, sendJson, type ApiBody } from '../lib/api';
import { t } from '../lib/i18n';
import { CommandButton, Page, Result, TextField, UnsignedLinks } from './ui';

export function RegisterForm({ timeZone = browserTimeZone() }: { timeZone?: string }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [code, setCode] = useState('');
  const [sentAt, setSentAt] = useState<number | undefined>(undefined);
  const [now, setNow] = useState(() => Date.now());
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  useEffect(() => {
    if (sentAt === undefined) {
      return undefined;
    }
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [sentAt]);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/registrations', 'POST', {
      username,
      email,
      password,
      nickname,
      timezone: timeZone,
    });
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      setSentAt(Date.now());
    }
  }

  async function verify() {
    if (phase === 'waiting' || sentAt === undefined) {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/registrations/verify', 'POST', { code });
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      window.location.assign('/login');
    }
  }

  async function resend() {
    if (phase === 'waiting' || sentAt === undefined || now - sentAt < 60_000) {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/registrations/resend', 'POST', { email, password });
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      setSentAt(Date.now());
    }
  }

  const elapsed = sentAt === undefined ? 0 : now - sentAt;
  const resendIn = Math.max(0, 60_000 - elapsed);
  const expiresIn = Math.max(0, 10 * 60_000 - elapsed);

  return (
    <Page
      variant="auth"
      title="Create your account"
      subtitle="A few details are all it takes to get your personal calendar started."
      links={
        <a className="auth-link" href="/login">
          {t('Back to log in')}
        </a>
      }
    >
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="Username" value={username} onChange={setUsername} />
        <TextField label="Email" value={email} onChange={setEmail} />
        <TextField label="Password" value={password} onChange={setPassword} type="password" />
        <TextField label="Nickname" value={nickname} onChange={setNickname} />
        <CommandButton variant="primary" type="submit">
          Register
        </CommandButton>
      </form>
      {sentAt !== undefined ? (
        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault();
            void verify();
          }}
        >
          <TextField label="Verification code" value={code} onChange={setCode} />
          <p>
            {t('Code expires in')} {formatRemaining(expiresIn)}
          </p>
          <CommandButton variant="primary" type="submit">
            {t('Verification code')}
          </CommandButton>
          <CommandButton variant="quiet" disabled={resendIn > 0} onClick={() => void resend()}>
            {resendIn > 0
              ? `${t('Resend available in')} ${formatRemaining(resendIn)}`
              : 'Resend code'}
          </CommandButton>
        </form>
      ) : null}
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

function formatRemaining(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function VerifyForm({ onOk }: { onOk: (path: string) => void }) {
  return (
    <ProofForm
      title="Verify your email"
      subtitle="Enter the one-time proof associated with this registration."
      active="/verify"
      fields={['Proof']}
      command="Verify"
      path="/api/registrations/verify"
      onOk={() => onOk('/login')}
      build={(values) => ({ code: values.Proof ?? '' })}
    />
  );
}

export function CancelRegistrationForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/registrations/cancel', 'POST', { email, password });
    setBody(next);
    setPhase('done');
  }

  return (
    <Page
      variant="auth"
      title="Cancel registration"
      subtitle="Remove a registration that has not been verified."
      links={<UnsignedLinks active="/register/cancel" />}
    >
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="Email" value={email} onChange={setEmail} />
        <TextField label="Password" value={password} onChange={setPassword} type="password" />
        <CommandButton variant="primary" type="submit">
          Cancel registration
        </CommandButton>
      </form>
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

export function LoginForm({ initial, onOk }: { initial?: ApiBody; onOk: (path: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>(
    initial === undefined ? 'idle' : 'done',
  );
  const [body, setBody] = useState<ApiBody | undefined>(initial);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/sessions', 'POST', { email, password });
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      onOk('/calendar');
    }
  }

  return (
    <Page variant="auth" title="Welcome back" subtitle="Sign in to open your personal calendar.">
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="Email" value={email} onChange={setEmail} />
        <TextField label="Password" value={password} onChange={setPassword} type="password" />
        <CommandButton variant="primary" type="submit">
          Log in
        </CommandButton>
      </form>
      <p className="register-prompt">
        <span>{t('No account?')}</span>
        <a className="auth-link" href="/register">
          {t('Register')}
        </a>
      </p>
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

export function StartRecoveryForm() {
  const [email, setEmail] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/recoveries', 'POST', { email });
    setBody(next);
    setPhase('done');
  }

  return (
    <Page
      variant="auth"
      title="Recover your password"
      subtitle="Enter the email associated with your account."
      links={<UnsignedLinks active="/recovery" />}
    >
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="Email" value={email} onChange={setEmail} />
        <CommandButton variant="primary" type="submit">
          Start recovery
        </CommandButton>
      </form>
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

export function CompleteRecoveryForm({ onOk }: { onOk: (path: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [proof, setProof] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson('/api/recoveries/complete', 'POST', {
      email,
      password,
      proof,
    });
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      onOk('/login');
    }
  }

  return (
    <Page
      variant="auth"
      title="Choose a new password"
      subtitle="Use your recovery proof to restore access to your account."
      links={<UnsignedLinks active="/recovery/complete" />}
    >
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="Email" value={email} onChange={setEmail} />
        <TextField label="New password" value={password} onChange={setPassword} type="password" />
        <TextField label="Proof" value={proof} onChange={setProof} />
        <CommandButton variant="primary" type="submit">
          Complete recovery
        </CommandButton>
      </form>
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

function ProofForm({
  title,
  subtitle,
  active,
  fields,
  command,
  path,
  build,
  onOk,
}: {
  title: string;
  subtitle: string;
  active: string;
  fields: string[];
  command: string;
  path: string;
  build: (values: Record<string, string>) => unknown;
  onOk?: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson(path, 'POST', build(values));
    setBody(next);
    setPhase('done');
    if (next.result === 'ok') {
      onOk?.();
    }
  }

  return (
    <Page
      variant="auth"
      title={title}
      subtitle={subtitle}
      links={<UnsignedLinks active={active} />}
    >
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        {fields.map((label) => (
          <TextField
            key={label}
            label={label}
            value={values[label] ?? ''}
            onChange={(value) => setValues((current) => ({ ...current, [label]: value }))}
          />
        ))}
        <CommandButton variant="primary" type="submit">
          {command}
        </CommandButton>
      </form>
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}
