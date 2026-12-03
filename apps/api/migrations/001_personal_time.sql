-- First personal-time migration (MySQL). Ten product tables. No team, invitation, link, or search table.
-- detached_from_event_id is checked when written. Deleting the series row does not
-- cascade to the detached Event and does not clear that column. A restrictive foreign
-- key would block the approved series-deletion order, which removes the series row
-- and keeps the detached Event's detached_from_event_id.

CREATE TABLE accounts (
  id CHAR(36) NOT NULL PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash TEXT NOT NULL,
  nickname TEXT NULL,
  timezone VARCHAR(64) NOT NULL,
  verified_at DATETIME(3) NULL,
  CONSTRAINT accounts_username_unique UNIQUE (username),
  CONSTRAINT accounts_email_unique UNIQUE (email)
);

CREATE TABLE retired_usernames (
  username VARCHAR(255) NOT NULL PRIMARY KEY,
  retired_at DATETIME(3) NOT NULL
);

CREATE TABLE sessions (
  id CHAR(36) NOT NULL PRIMARY KEY,
  account_id CHAR(36) NOT NULL,
  secret_hash TEXT NOT NULL,
  ended_at DATETIME(3) NULL,
  CONSTRAINT sessions_account_id_fk FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE CASCADE
);

CREATE TABLE proofs (
  id CHAR(36) NOT NULL PRIMARY KEY,
  account_id CHAR(36) NOT NULL,
  purpose VARCHAR(32) NOT NULL,
  code_hash TEXT NOT NULL,
  used_at DATETIME(3) NULL,
  superseded_at DATETIME(3) NULL,
  CONSTRAINT proofs_account_id_fk FOREIGN KEY (account_id) REFERENCES accounts (id) ON DELETE CASCADE,
  CONSTRAINT proofs_purpose_check CHECK (purpose IN ('verification', 'recovery'))
);

CREATE TABLE calendars (
  id CHAR(36) NOT NULL PRIMARY KEY,
  owner_account_id CHAR(36) NOT NULL,
  kind VARCHAR(32) NOT NULL,
  CONSTRAINT calendars_owner_account_id_unique UNIQUE (owner_account_id),
  CONSTRAINT calendars_owner_account_id_fk FOREIGN KEY (owner_account_id) REFERENCES accounts (id) ON DELETE CASCADE,
  CONSTRAINT calendars_kind_check CHECK (kind IN ('personal'))
);

CREATE TABLE events (
  id CHAR(36) NOT NULL PRIMARY KEY,
  calendar_id CHAR(36) NOT NULL,
  creator_account_id CHAR(36) NOT NULL,
  repetition VARCHAR(16) NOT NULL,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  visibility VARCHAR(16) NOT NULL,
  start_instant DATETIME(3) NULL,
  end_instant DATETIME(3) NULL,
  local_start TIME NULL,
  local_end TIME NULL,
  anchor_date DATE NULL,
  weekday SMALLINT NULL,
  month_day SMALLINT NULL,
  detached_from_event_id CHAR(36) NULL,
  original_start_instant DATETIME(3) NULL,
  CONSTRAINT events_calendar_id_fk FOREIGN KEY (calendar_id) REFERENCES calendars (id),
  CONSTRAINT events_creator_account_id_fk FOREIGN KEY (creator_account_id) REFERENCES accounts (id),
  CONSTRAINT events_title_not_blank CHECK (CHAR_LENGTH(TRIM(title)) > 0),
  CONSTRAINT events_visibility_check CHECK (visibility IN ('public', 'private')),
  CONSTRAINT events_repetition_check CHECK (repetition IN ('none', 'daily', 'weekly', 'monthly')),
  CONSTRAINT events_shape_check CHECK (
    (
      repetition = 'none'
      AND start_instant IS NOT NULL
      AND end_instant IS NOT NULL
      AND end_instant > start_instant
      AND local_start IS NULL
      AND local_end IS NULL
      AND anchor_date IS NULL
      AND weekday IS NULL
      AND month_day IS NULL
    )
    OR (
      repetition = 'daily'
      AND start_instant IS NULL
      AND end_instant IS NULL
      AND local_start IS NOT NULL
      AND local_end IS NOT NULL
      AND local_start <> local_end
      AND anchor_date IS NOT NULL
      AND weekday IS NULL
      AND month_day IS NULL
      AND detached_from_event_id IS NULL
      AND original_start_instant IS NULL
    )
    OR (
      repetition = 'weekly'
      AND start_instant IS NULL
      AND end_instant IS NULL
      AND local_start IS NOT NULL
      AND local_end IS NOT NULL
      AND local_start <> local_end
      AND anchor_date IS NOT NULL
      AND weekday IS NOT NULL
      AND month_day IS NULL
      AND detached_from_event_id IS NULL
      AND original_start_instant IS NULL
    )
    OR (
      repetition = 'monthly'
      AND start_instant IS NULL
      AND end_instant IS NULL
      AND local_start IS NOT NULL
      AND local_end IS NOT NULL
      AND local_start <> local_end
      AND anchor_date IS NOT NULL
      AND weekday IS NULL
      AND month_day BETWEEN 1 AND 28
      AND detached_from_event_id IS NULL
      AND original_start_instant IS NULL
    )
  )
);

CREATE TRIGGER events_detached_from_event_insert
  BEFORE INSERT ON events
  FOR EACH ROW
BEGIN
  IF NEW.detached_from_event_id IS NOT NULL
    AND NOT EXISTS (SELECT 1 FROM events e WHERE e.id = NEW.detached_from_event_id) THEN
    SIGNAL SQLSTATE '23000'
      SET MESSAGE_TEXT = 'detached_from_event_id does not reference an event';
  END IF;
END;

CREATE TRIGGER events_detached_from_event_update
  BEFORE UPDATE ON events
  FOR EACH ROW
BEGIN
  IF NEW.detached_from_event_id IS NOT NULL
    AND (
      OLD.detached_from_event_id IS NULL
      OR NEW.detached_from_event_id <> OLD.detached_from_event_id
    )
    AND NOT EXISTS (SELECT 1 FROM events e WHERE e.id = NEW.detached_from_event_id) THEN
    SIGNAL SQLSTATE '23000'
      SET MESSAGE_TEXT = 'detached_from_event_id does not reference an event';
  END IF;
END;

CREATE TABLE series_freezes (
  series_event_id CHAR(36) NOT NULL,
  original_start_instant DATETIME(3) NOT NULL,
  start_instant DATETIME(3) NOT NULL,
  end_instant DATETIME(3) NOT NULL,
  PRIMARY KEY (series_event_id, original_start_instant),
  CONSTRAINT series_freezes_series_event_id_fk FOREIGN KEY (series_event_id) REFERENCES events (id) ON DELETE CASCADE
);

CREATE TABLE series_absences (
  series_event_id CHAR(36) NOT NULL,
  original_start_instant DATETIME(3) NOT NULL,
  civil_date DATE NOT NULL,
  PRIMARY KEY (series_event_id, original_start_instant),
  CONSTRAINT series_absences_series_event_id_fk FOREIGN KEY (series_event_id) REFERENCES events (id) ON DELETE CASCADE
);

CREATE TABLE series_skip_rules (
  series_event_id CHAR(36) NOT NULL,
  timezone VARCHAR(64) NOT NULL,
  local_start TIME NOT NULL,
  local_end TIME NOT NULL,
  PRIMARY KEY (series_event_id, timezone, local_start, local_end),
  CONSTRAINT series_skip_rules_series_event_id_fk FOREIGN KEY (series_event_id) REFERENCES events (id) ON DELETE CASCADE
);

CREATE TABLE series_choices (
  series_event_id CHAR(36) NOT NULL,
  civil_date DATE NOT NULL,
  earlier_instant DATETIME(3) NOT NULL,
  later_instant DATETIME(3) NOT NULL,
  chosen_instant DATETIME(3) NULL,
  PRIMARY KEY (series_event_id, civil_date),
  CONSTRAINT series_choices_series_event_id_fk FOREIGN KEY (series_event_id) REFERENCES events (id) ON DELETE CASCADE
);
