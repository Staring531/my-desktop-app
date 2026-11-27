# Data Design: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Authority: `docs/technical/personal-time/04-data-design.md`, TD-PT-2, and TD-PT-4.

No desktop table, file, or migration. Personal-time rows stay in the API's PostgreSQL database. This delivery does not read or write `team-record.json`. Electron may keep its own cookie jar for the website origin. That jar is not a business store. The cookie follows the same session-cookie discard rules Chromium already applies. That is TD-PT-3. The desktop app adds no lifetime.
