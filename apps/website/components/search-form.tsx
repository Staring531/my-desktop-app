'use client';

import { useState } from 'react';
import { sendJson, type ApiBody, type SearchAccount } from '../lib/api';
import { t } from '../lib/i18n';
import { CommandButton, Page, Result, SearchLinks, TextField } from './ui';

export function SearchForm() {
  const [q, setQ] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);

  async function submit() {
    if (phase === 'waiting') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson(`/api/search?q=${encodeURIComponent(q)}`, 'GET');
    setBody(next);
    setPhase('done');
  }

  const accounts = body?.result === 'ok' ? (body.accounts ?? []) : [];

  return (
    <Page title="Search" subtitle="Find a person by username or nickname." links={<SearchLinks />}>
      <form
        className="date-range-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <TextField label="q" value={q} onChange={setQ} />
        <CommandButton variant="primary" type="submit">
          Search
        </CommandButton>
      </form>
      {accounts.map((account) => (
        <PersonRow key={account.username} account={account} />
      ))}
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

function PersonRow({ account }: { account: SearchAccount }) {
  return (
    <a className="event-card person-row" href={`/u/${encodeURIComponent(account.username)}`}>
      <div className="event-content">
        <div className="event-heading">
          <h3>{account.username}</h3>
        </div>
        {account.nickname === null ? null : <p className="event-meta">{account.nickname}</p>}
      </div>
    </a>
  );
}
