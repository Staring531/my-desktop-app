# Repository Analysis: Search and Username Personal Calendar

- Stage: 0 — Repository Analysis
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` version 0.1, including the DEC-094 / DEC-095 next-website-delivery wording (APPROVED 2026-12-02)
- This file does not replace `docs/technical/personal-time/00-repository-analysis.md` or `docs/technical/personal-time/desktop/00-repository-analysis.md`
- This analysis does not modify application code

Labels:

- **Fact** — observed in a named file during this inspection.
- **Inference** — a conclusion drawn from those facts. It is not a design decision.
- **Open** — unresolved. It is not a product or technology decision.

## 1. Product baseline

### Facts

- The user approved the DEC-094 next-website-delivery PRD wording on 2026-12-02. DEC-095 records that approval and authorizes Technical Design for this slice. It does not authorize UI/UX, application code, or deployment.
- This slice is search by username or nickname, and opening a personal calendar page by username, including another person's public Calendar. Sharing links and teams stay later. Desktop stays the first website delivery and excludes search (DEC-083, DEC-084).
- Applicable rules: BR-L1, BR-L2, BR-L3, BR-L9. Applicable criteria: AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15.
- BR-L1 and BR-L3 are unchanged. Search is logged-in only. Username match is whole-value and at most one account. Nickname match is whole stored nickname and may return several accounts. Email is never shown. A private Event is hidden and does not reveal its existence. A visitor sees public Event fields in the viewer's timezone. The owner who opens that owner's username address sees public and private Events and may create, change, and delete them as on the existing personal Calendar. Another logged-in user cannot create, change, or delete Events there and cannot choose a doubled start for the owner.
- First-delivery BR-P2 and AC-P03 still apply to `GET /api/calendar`: another logged-in user must not receive the owner's Calendar through that existing route.

### Inference

- This slice is a delta on the approved first-delivery technical design. It must not replace TD-PT-1, TD-PT-2, or TD-PT-3, and it must not change first-delivery routes' owner-only behavior.

## 2. Repository facts

### Applications and stack

- `apps/website` is Next.js 15. `apps/website/next.config.mjs` rewrites `/api/:path*` to `API_ORIGIN` or `http://127.0.0.1:4000`. `apps/website/lib/api.ts` sends cookie credentials with `credentials: 'include'`.
- `apps/api` is NestJS 11. `apps/api/src/app.module.ts` registers Health, Registrations, Sessions, Recoveries, Account, Calendar, and Events. There is no Search controller.
- The running store is MySQL. `apps/api/src/db/connection.ts` uses `mysql2/promise`. `apps/api/migrations/001_personal_time.sql` creates the ten first-delivery tables. Tests use `apps/api/src/db/test-mysql.ts`. TD-PT-2 named PostgreSQL; the implemented first delivery uses MySQL. This slice uses the running store.
- Session is TD-PT-3: HttpOnly cookie, server row, no expiry column. `readPresentedSession` and `lockOpenSession` are the session check used by Calendar and Event writes.

### Identity and Calendar

- `accounts.username` is unique. `retired_usernames.username` is the primary key. Nickname is nullable text stored without outer whitespace (`storedNickname` in `apps/api/src/identity/display-name.ts`). Display name is nickname or username.
- `GET /api/calendar?from=&to=` (`apps/api/src/calendar/calendar.controller.ts`, `calendar.service.ts`) loads the session account's personal Calendar only. It does not accept another account id. Another logged-in cookie receives that other account's own Calendar. Logged-out returns `{ result: 'logged_out' }` with no Calendar and no Event (`apps/api/src/calendar/calendar.test.ts`).
- Expansion is `loadSnapshot` then `expandRange` in `apps/api/src/events/expand.ts`. Occurrence objects include `state`, `visibility`, `title`, `location`, `description`, `displayName`, civil `date`, and absolute `start` / `end` when scheduled.
- Event writes (`apps/api/src/events/event.service.ts`) require `creator_account_id` to equal the session account. A mismatch returns `not_found`, the same as a missing Event.

### Website pages

- Current website routes: `/`, `/register`, `/register/cancel`, `/verify`, `/login`, `/recovery`, `/recovery/complete`, `/calendar`, `/events/new`, `/events/[id]`, `/account`.
- `apps/website/app/calendar/page.tsx` renders `CalendarPage` → `CalendarForm`. That form calls `GET /api/calendar` and `POST /api/events/:id/choices`. It shows `occurrence.start` and `occurrence.end` as returned instants. It loads the session timezone from `GET /api/account`.
- `apps/website/components/forms.test.tsx` asserts the source does not offer search, sharing, a team, or another calendar.

### Approved first-delivery design

- `docs/technical/personal-time/05-application-design.md` section 1: the first delivery does not register search, public Calendar, sharing, or team routes.
- `docs/technical/personal-time/06-security-and-access-control.md` section 3: `GET /api/calendar` does not accept another account id. Section 7: no first-delivery route grants access to another person's Calendar.
- `docs/technical/personal-time/04-data-design.md`: unique username, unique email, one personal Calendar per owner. No search table. Nickname has no uniqueness constraint.
- Desktop design in `docs/technical/personal-time/desktop/` matches the first website delivery and does not add search.

## 3. Reusable code

- Session cookie check, civil-date parse, `expandRange`, `loadSnapshot`, `displayName` / `storedNickname`, Event write ownership, existing result bodies (`ok`, `logged_out`, `save_rejected`, `not_found`, `operation_failed`).
- Username uniqueness and retirement already enforce BR-L2 for deleted usernames: the account row is gone and the username is in `retired_usernames`.

## 4. What this inspection does not decide

- Hosting, mail provider, session length, and desktop search. Those stay outside this slice.

Closed later in this package: website path `/u/:username` (TD-PT-S3); one `q` with username-then-nickname (DEC-096); visitor omits skipped and `choice_required` (TD-PT-S4).

## 5. Next stage

Technical requirements and architecture for this slice only. Application code stays unauthorized.
