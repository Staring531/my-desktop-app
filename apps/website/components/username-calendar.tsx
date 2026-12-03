'use client';

import { useState } from 'react';
import { sendJson, type ApiBody, type Occurrence } from '../lib/api';
import { t } from '../lib/i18n';
import { CommandButton, Page, Result, TextField, UsernameLinks } from './ui';

export function UsernameCalendar({ username }: { username: string }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'done'>('idle');
  const [body, setBody] = useState<ApiBody | undefined>(undefined);
  const [selected, setSelected] = useState<Record<string, string>>({});

  async function showRange() {
    if (phase === 'waiting' || from === '' || to === '') {
      return;
    }
    setPhase('waiting');
    const next = await sendJson(
      `/api/calendars/${encodeURIComponent(username)}?from=${from}&to=${to}`,
      'GET',
    );
    setBody(next);
    setPhase('done');
  }

  async function choose(occurrence: Occurrence) {
    const instant = selected[choiceKey(occurrence)];
    if (phase === 'waiting' || instant === undefined || !occurrence.instants?.includes(instant)) {
      return;
    }
    setPhase('waiting');
    const write = await sendJson(`/api/events/${occurrence.id}/choices`, 'POST', {
      date: occurrence.date,
      instant,
    });
    if (write.result !== 'ok') {
      setBody(write);
      setPhase('done');
      return;
    }
    const next = await sendJson(
      `/api/calendars/${encodeURIComponent(username)}?from=${from}&to=${to}`,
      'GET',
    );
    setBody(next.result === 'ok' ? next : write);
    setPhase('done');
  }

  const ready = from !== '' && to !== '';
  const owner = body?.owner === true;
  const occurrences = body?.occurrences ?? [];
  const timezone = body?.timezone;

  return (
    <Page title={username} links={<UsernameLinks />}>
      <section className="calendar-toolbar" aria-label="Calendar date range">
        <div className="toolbar-copy">
          <strong>{t('View your dates')}</strong>
          <span>{t('Choose the range you want to see.')}</span>
        </div>
        <form
          className="date-range-form"
          onSubmit={(event) => {
            event.preventDefault();
            void showRange();
          }}
        >
          <TextField label="From" value={from} onChange={setFrom} type="date" />
          <TextField label="To" value={to} onChange={setTo} type="date" />
          <CommandButton variant={ready ? 'primary' : 'quiet'} type="submit">
            Show range
          </CommandButton>
        </form>
      </section>
      {timezone === undefined ? null : (
        <p className="event-meta timezone-line">
          {t('timezone')} {timezone}
        </p>
      )}
      {groups(occurrences).map((group) => (
        <section className="day-group" key={group.date} aria-label={group.date}>
          <div className="day-heading">
            <h2>{group.date}</h2>
            <span>
              {group.items.length} {t(group.items.length === 1 ? 'event' : 'events')}
            </span>
          </div>
          {group.items.map((occurrence) => (
            <OccurrenceCard
              key={`${occurrence.id}-${occurrence.date}`}
              occurrence={occurrence}
              owner={owner}
              timezone={timezone}
              selected={selected[choiceKey(occurrence)]}
              onSelect={(instant) =>
                setSelected((current) => ({ ...current, [choiceKey(occurrence)]: instant }))
              }
              onChoose={() => void choose(occurrence)}
            />
          ))}
        </section>
      ))}
      {body?.result === 'ok' && occurrences.length === 0 && !owner ? (
        <p className="empty-state">{t('No public scheduled occurrences in this range.')}</p>
      ) : null}
      <Result phase={phase} {...(body === undefined ? {} : { body })} />
    </Page>
  );
}

function OccurrenceCard({
  occurrence,
  owner,
  timezone,
  selected,
  onSelect,
  onChoose,
}: {
  occurrence: Occurrence;
  owner: boolean;
  timezone: string | undefined;
  selected: string | undefined;
  onSelect: (instant: string) => void;
  onChoose: () => void;
}) {
  const series =
    owner && occurrence.state === 'scheduled' && occurrence.originalStart !== undefined;
  const chosen = selected !== undefined && occurrence.instants?.includes(selected) === true;
  return (
    <article
      className={`event-card event-card--${occurrence.visibility} event-card--${occurrence.state}`}
    >
      <div className="event-time">
        <span className="event-time-label">
          {occurrence.state === 'scheduled' ? 'Scheduled time' : 'Occurrence status'}
        </span>
        {occurrence.state === 'scheduled' ? (
          <>
            <span className="event-time-value">{formatInstant(occurrence.start, timezone)}</span>
            <span className="event-time-arrow">{t('to')}</span>
            <span className="event-time-value">{formatInstant(occurrence.end, timezone)}</span>
          </>
        ) : (
          <span className="event-time-value">
            {occurrence.state === 'skipped' ? 'No occurrence generated' : 'Choose a start time'}
          </span>
        )}
      </div>
      <div className="event-content">
        <div className="event-heading">
          <h3>{occurrence.title}</h3>
          <div className="event-chips">
            <span className={`status-chip ${occurrence.visibility}`}>
              {t(occurrence.visibility)}
            </span>
            <span className={`status-chip ${occurrence.state}`}>{t(occurrence.state)}</span>
          </div>
        </div>
        {occurrence.location === '' ? null : <p className="event-meta">{occurrence.location}</p>}
        {occurrence.description === '' ? null : (
          <p className="event-description">{occurrence.description}</p>
        )}
        {occurrence.username === undefined ? null : (
          <p className="event-meta">{occurrence.username}</p>
        )}
        {occurrence.nickname === null || occurrence.nickname === undefined ? null : (
          <p className="event-meta">{occurrence.nickname}</p>
        )}
        {owner ? (
          <div className="event-actions">
            {series ? (
              <>
                <a className="action-link" href={eventHref(occurrence, false)}>
                  {t('Series')}
                </a>
                <a className="action-link" href={eventHref(occurrence, true)}>
                  {t('This occurrence')}
                </a>
              </>
            ) : (
              <a className="action-link" href={eventHref(occurrence, false)}>
                {t('Event')}
              </a>
            )}
          </div>
        ) : null}
        {owner && occurrence.state === 'choice_required' ? (
          <fieldset className="choice-panel">
            <legend>{t('Choose one of the returned times')}</legend>
            <div className="choice-options">
              {occurrence.instants?.map((instant) => (
                <label className="choice-option" key={instant}>
                  <input
                    type="radio"
                    name={choiceKey(occurrence)}
                    value={instant}
                    checked={selected === instant}
                    onChange={() => onSelect(instant)}
                  />
                  <span>{formatInstant(instant, timezone)}</span>
                </label>
              ))}
            </div>
            <div>
              <CommandButton variant={chosen ? 'primary' : 'quiet'} onClick={onChoose}>
                Submit choice
              </CommandButton>
            </div>
          </fieldset>
        ) : null}
      </div>
    </article>
  );
}

function formatInstant(value: string | undefined, timeZone: string | undefined): string {
  if (value === undefined) {
    return '';
  }
  if (timeZone === undefined) {
    return value;
  }
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(value));
}

function groups(occurrences: Occurrence[]): Array<{ date: string; items: Occurrence[] }> {
  const grouped: Array<{ date: string; items: Occurrence[] }> = [];
  for (const occurrence of occurrences) {
    const current = grouped.find((group) => group.date === occurrence.date);
    if (current === undefined) {
      grouped.push({ date: occurrence.date, items: [occurrence] });
    } else {
      current.items.push(occurrence);
    }
  }
  return grouped;
}

function choiceKey(occurrence: Occurrence): string {
  return `${occurrence.id}:${occurrence.date}`;
}

function eventHref(occurrence: Occurrence, oneOccurrence: boolean): string {
  const params = new URLSearchParams();
  params.set('title', occurrence.title);
  params.set('location', occurrence.location);
  params.set('description', occurrence.description);
  params.set('visibility', occurrence.visibility);
  if (occurrence.start !== undefined) {
    params.set('start', occurrence.start);
  }
  if (occurrence.end !== undefined) {
    params.set('end', occurrence.end);
  }
  if (oneOccurrence) {
    const original = occurrence.originalStart ?? occurrence.start;
    if (original !== undefined) {
      params.set('originalStart', original);
    }
  }
  return `/events/${occurrence.id}?${params.toString()}`;
}
