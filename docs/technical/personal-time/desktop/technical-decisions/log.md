# Technical Decision Log: Personal Time Desktop

- Date: 2026-11-26
- This log does not replace `docs/technical/personal-time/technical-decisions/log.md`. TD-PT-1, TD-PT-2, and TD-PT-3 stay as approved there. TD-PT-1 left the desktop shell unselected. TD-PT-4 selects it for this delivery only.

## TD-PT-4 — Electron window loads the website

- **Status:** Confirmed by the user on 2026-11-26
- **Decision:** The desktop delivery uses the existing Electron application as one window. The window loads `WEBSITE_ORIGIN`, or `http://127.0.0.1:3000` when that variable is absent. The pages remain the Next.js website. The window does not copy those pages, does not call the personal-time API except through the website, and does not open `team-record.json`. No production host is selected.
- **Alternative rejected:** A second copy of the website components, a new desktop API client, syncing `team-record.json`, or a new desktop shell.
- **Consequence:** Electron keeps its own cookie jar for the website origin. A person logs in inside the desktop window. The same account then reads the same API rows. The user approved the complete desktop technical design on 2026-11-26. That approval includes TD-PT-4. It does not authorize application code.
