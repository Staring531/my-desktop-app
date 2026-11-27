# Repository Analysis: Personal Time Desktop

- Stage: 0 — Repository Analysis
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A, APPROVED by the user on 2026-11-26 (DEC-084). The behavior is DEC-083.
- This file does not replace `docs/technical/00-repository-analysis.md` or `docs/technical/personal-time/00-repository-analysis.md`.
- `docs/process/TECHNICAL_DESIGN.md` still names `docs/product/04-prd.md` as its example baseline. That sentence is stale for this design. The authority for this design is section 2A.

## 1. Approved scope

The desktop team busy/free product is retired. `docs/product/04-prd.md` remains its historical text. The desktop app matches the current website first delivery: the same functions and the same pages. It includes registration, email verification, login, password recovery, one personal Calendar, Events, public or private visibility, daily, weekly, and monthly repetition, conflict warnings, the calendar timezone, and account deletion. It adds no business rule the website does not already have.

Search, another person's Calendar, sharing links, and teams stay after the first website delivery. They are not part of this desktop app. DEC-021 stays confirmed for that later delivery. AC-L13 remains the data rule: the same account sees the same Calendar and Events through the website and the desktop app.

This analysis does not authorize deleting `apps/desktop` or writing a desktop client.

## 2. Observed repository facts

- The personal-time technical design in `docs/technical/personal-time/` was approved on 2026-11-24, including TD-PT-1, TD-PT-2, and TD-PT-3. TD-PT-1 selects `apps/website` (Next.js) and `apps/api` (NestJS). It leaves the desktop shell unselected. TD-PT-2 gives the API one PostgreSQL database. TD-PT-3 uses an HttpOnly session cookie with no expiry attribute.
- `apps/api` owns the personal-time business rules. `apps/website/next.config.mjs` rewrites `/api` to `API_ORIGIN` or `http://127.0.0.1:4000`. `apps/website/lib/api.ts` sends cookie credentials with `credentials: 'include'`.
- `apps/desktop` is an Electron 35 application built with electron-vite and React 19. `apps/desktop/src/main/index.ts` opens a BrowserWindow and registers IPC to a local coordinator. `apps/desktop/src/main/store/index.ts` reads and replaces `team-record.json` under Electron's user-data path. The desktop domain implements the retired team product. It does not call `apps/api`.
- The current website pages are the running personal-time UI: register, verify, cancel registration, log in, start recovery, complete recovery, calendar, event, and account. The document title in `apps/website/app/layout.tsx` is `Personal Time`.
- `docs/technical/personal-time/10-implementation-plan.md` still defers the desktop client and tells personal-time tasks not to import the desktop domain or touch `team-record.json`. That plan was approved before DEC-083 and DEC-084.

## 3. Constraints carried into this design

- The API remains the only writer of personal-time business data. The desktop app does not gain a second business store.
- `team-record.json` is not personal-time data. This design does not migrate it.
- Session behavior stays TD-PT-3. This design does not invent a session length. DEC-038 is still open.
- No web framework, server framework, or desktop shell was selected by the original personal-time technical design. TD-PT-4, confirmed on 2026-11-26, selects the existing Electron shell for this delivery and loads the existing website pages. That choice is recorded in `technical-decisions/log.md` and `02-architecture.md`.
- Page parity is a product requirement. Two copies of the page components can drift. TD-PT-4 avoids a second copy by loading the website.

## 4. Not observed

- A desktop client of `apps/api`.
- A packaged desktop build that loads the website.
- A product decision that the desktop may be used while the API is unreachable in a way the website cannot. The website reports `operation_failed` when the request fails. This analysis does not add an offline mode.
