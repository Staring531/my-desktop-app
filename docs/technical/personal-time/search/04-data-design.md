# Data Design: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- This file does not replace `docs/technical/personal-time/04-data-design.md`

## 1. Tables

No new table. No search document. No sharing-link table.

Reads use existing `accounts`, `retired_usernames`, `calendars`, `events`, `series_freezes`, `series_absences`, `series_skip_rules`, and `series_choices`.

## 2. Lookups

| Lookup | Existing constraint | This slice |
|---|---|---|
| Username equality | Unique `accounts.username` | Same comparison as that unique index. Verified rows only (`verified_at IS NOT NULL`). |
| Nickname equality | No uniqueness | Same comparison as username equality (store collation). Verified rows only. Optional non-unique index later; DEC-079 sets no performance target. |
| Retired username | `retired_usernames.username` primary key | Not queried to distinguish retired from unknown. A miss is a miss. |
| Personal Calendar | Unique `calendars.owner_account_id` | Loaded for the path account after username resolve. |

## 3. Migration

This slice adds no required migration. An optional nickname index, if added during implementation, is a non-unique index on `accounts.nickname` and does not change nullability or uniqueness.

## 4. What is not stored

- A denormalized public Calendar copy
- A search-result cache
- Viewer timezone on an Event row
