# UI/UX Design Requirements — Search and Username Calendar, Stage 0 Readiness

- Stage: 9 — Handoff complete; coding NOT AUTHORIZED
- Date: 2026-12-02
- Status: **Stages 0–9 complete for the search-slice UI/UX package.** Stage 8 APPROVED (DEC-108) including the PTS-006–PTS-009 chrome/visual delta. Stage 9 handoff: `15-handoff.md`. Coding for PTS-001–PTS-010 authorized 2026-12-02 (DEC-109). Deployment remains unauthorized. `apps/website` runtime screenshots of `/search` and `/u/:username` remain **NOT RUN**.
- Product authority: `docs/product/06-prd-personal-time.md` next-website-delivery wording (DEC-095), DEC-096, DEC-097
- Design authority: `docs/technical/personal-time/search/` `00` through `09` and `technical-decisions/log.md`, APPROVED (DEC-098), including TD-PT-S1 through TD-PT-S5
- Plan authority: `docs/technical/personal-time/search/10-implementation-plan.md`, APPROVED (DEC-099) with the DEC-108 presentation delta. That approval does not authorize application code.
- This file does not replace `docs/ui-ux/personal-time/00-design-requirements.md`, which remains the first-delivery website readiness record.

## 1. What this stage is

Inspection of the running website, the approved search-slice contracts, and the confirmed plan. Candidate surfaces and traces below are proposals. They are not a Stage 1 structural baseline.

No visual direction is chosen here. No token value is proposed. No application file is changed. The Implementation Plan is not edited.

The user reviewed this analysis on 2026-12-02, continued to Stage 1, and accepted S-10, S-11, and Search in signed-in chrome the same day (DEC-100). Visual brief and directions wait for Stage 2.

## 2. Approval check

| Input | Status | What this stage may use |
|---|---|---|
| PRD next-website-delivery split | APPROVED, DEC-095 | BR-L1, BR-L2, BR-L3, BR-L9. AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15. DEC-096, DEC-097. Sharing and teams stay out. |
| Search-slice Technical Design | APPROVED, DEC-098 | `GET /api/search?q=`, `GET /api/calendars/:username?from=&to=`, website `/search` and `/u/:username`. `GET /api/calendar` stays owner-only. Do not reuse `CalendarForm` unchanged. |
| Implementation plan | APPROVED, DEC-099 | PTS-006 through PTS-009 are the website tasks. Visual system and tokens wait for this UI/UX package. |
| First-delivery UI package | Accepted structure S-01–S-09; running workspace presentation | Reusable `Page`, `TextField`, `CommandButton`, `Result`, `Guarded`. First-delivery destinations stay. |
| Desktop UI | DEC-083 / DEC-084 | Out of this slice. No desktop search page. |

## 3. Repository evidence

### Website runtime

- `apps/website` is Next.js 15 App Router, React 19. `app/globals.css` is the running stylesheet. Document title is `Personal Time` (`app/layout.tsx`).
- Signed-in chrome is `Page` variant `workspace`: indigo sidebar, brand lockup to `/calendar`, kicker “Workspace”, primary nav, profile footer (`components/ui.tsx`).
- Signed-in nav today: Calendar `/calendar`, New event `/events/new`, Account `/account`. No Search item. Icon set is calendar / new / account only.
- Unsigned chrome is a split auth shell. Search is logged-in only, so unsigned destinations are not new search surfaces.
- `CalendarForm` (`components/calendar-form.tsx`) calls `GET /api/calendar`, applies a second client `overlaps()` filter, prints raw ISO `start`/`end`, and offers doubled-start choice. The approved technical design forbids using that form unchanged on `/u/:username`.
- `Guarded` (`components/signed.tsx`) probes `GET /api/calendar` to decide in/out. A username page may reuse session checking, not that Calendar fetch for occurrence data.
- `lib/api.ts` sends `credentials: 'include'` and types `Occurrence` with `instants` and `originalStart`. Visitor bodies omit those fields.
- `components/forms.test.tsx` concatenates `app/` and `components/` and forbids `/search`. PTS-009 will narrow that check to first-delivery pages.
- `lib/i18n.ts` holds English/Chinese strings. New copy will need keys later; this stage does not invent product names.
- Fonts: `app/globals.css` uses `--font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`. No webfont file is loaded.
- Icons: inline SVG in `components/ui.tsx` (`calendar`, `new`, `account`, plus settings / log out / language in the profile footer). There is no search icon.
- Accessibility: `html lang="en"`. Workspace chrome uses labelled `nav`, `aria-current`, `aria-live` waiting and result regions, and labelled profile actions. DEC-079 leaves an accessibility standard open. This slice does not invent one.
- Viewport: no approved breakpoint or mobile layout. `globals.css` has a signed-in workspace shell. This stage does not add a theme switch or a dark theme.

### Existing design package

- Structure: `docs/ui-ux/personal-time/01-information-architecture.md` (S-01–S-09). Search and another person's Calendar have no destination there.
- Visual: running site follows the workspace redesign in `05-visual-design.md` (deep-indigo nav, violet action, light canvas). Agenda tokens in `tokens/design-tokens.json` are historical for Web presentation (`15-handoff.md`). Token file is marked WORKING until visual review.
- Components: PT-C field components exist in `11-component-specifications.md`. Website already maps text entry to `TextField` and commands to `CommandButton`.
- No `/search` or `/u/[username]` route file exists.

### Technical contracts this UI must keep

- One search field. Do not trim `q`. Username match wins; nickname only if no username (DEC-096).
- Results show username and nickname (or username alone). Never email.
- Empty and no-match lists are empty. They do not say retired versus never existed.
- Logged-out search and username Calendar show the existing logged-out result. No Calendar, no Event, no account list.
- `/u/:username` calls only `GET /api/calendars/:username?from=&to=` with civil dates.
- Owner: public and private, skipped, `choice_required` with two instants, existing write routes.
- Visitor: public scheduled only, times formatted in response `timezone` with that name shown, no create/edit/delete/choice, no client overlap filter.
- Percent-encode the username in the path. DEC-023 stays open.

## 4. Scope constraints versus taste constraints

**Scope** (from PRD or Technical Design; binds later redesign):

- No sharing-link UI, team UI, or desktop search.
- No email on search or public Calendar.
- Login required to search and to open a username Calendar.
- Visitor cannot write or choose a doubled start.
- Private Event existence is not revealed.
- Website must not call `GET /api/calendar` for `/u/:username` occurrence data.
- `GET /api/calendar` owner page `/calendar` remains.
- No dark-mode or theme-switch product surface (PRD has none).

**Taste** (visual preference; user may replace later without a PRD change):

- Whether Search is a fourth sidebar item next to Calendar / New event / Account.
- Density, cards, and how a search-result row looks.
- Whether owner `/u/:username` reuses workspace chrome identical to `/calendar`.
- Type sizes and colors of the running workspace, if this slice reuses that system.

## 5. Candidate IA and screens (proposals only)

```text
This session (in addition to S-01–S-09)
├── C-S10 Search
│     └── Results link to C-S11
└── C-S11 Username personal calendar
      ├── Owner: working Calendar (create, change, delete, choice)
      └── Visitor: read-only public scheduled occurrences
```

Proposed paths (already in Technical Design, not a new product decision):

| Candidate | Path | Actor |
|---|---|---|
| C-S10 | `/search` | Logged-in user |
| C-S11 | `/u/:username` | Owner of that username, or another logged-in user |

Owner versus visitor are states of C-S11, not two destinations. Logged-out opening of either path is the existing logged-out result, not a new screen.

First-delivery S-01–S-09 stay. `/calendar` stays the owner's first-delivery Calendar (S-07). C-S11 owner is the same working Calendar on the username address (AC-L14).

## 6. Candidate flows and AC map

| Candidate flow | AC | Surfaces | Notes |
|---|---|---|---|
| F-S01 Search people | AC-L01, AC-L12, DEC-096 | C-S10 | One field. Empty and ` Sam ` show nobody. Username hit excludes nickname-only rows. |
| F-S02 Open a result | AC-L02, AC-L14, AC-L15 | C-S10 → C-S11 | Encoded `/u/:username`. |
| F-S03 Own username address | AC-L14 | C-S11 owner | Full Calendar and writes. Not `CalendarForm` unchanged. |
| F-S04 Other username address | AC-L03, AC-L12, AC-L15, DEC-097 | C-S11 visitor | Public Event in viewer timezone; private hidden; no writes. |
| F-S05 Deleted or unknown username | AC-L02, AC-L12 | C-S11 | Logged-in: no Calendar. Logged-out: logged-out result. |
| First-delivery Calendar | AC-P03 | S-07 | Unchanged. Another cookie still does not open this Calendar via `/calendar`. |

## 7. Reusable assets

| Asset | Reuse |
|---|---|
| `Page` workspace shell | Yes, for C-S10 and C-S11. |
| `TextField`, `CommandButton`, `Result` | Yes. Search `q` is a `TextField`. |
| `Guarded` / session check | Yes for login wall. Do not use its Calendar body as C-S11 data. |
| `CalendarLinks` | Extend only if Stage 1 accepts a Search nav item. Today it has no Search. |
| `CalendarForm` | Do not reuse unchanged. Occurrence cards on C-S11 need a new composition that formats instants in `timezone` and hides writes for visitors. |
| `EventForm` | Owner C-S11 may send the person to existing S-08 routes. Visitor must not. |
| `globals.css` workspace tokens | Candidate reuse. Not approved as this slice's Gate 1 page set. |
| Desktop tokens / Agenda JSON | Do not import into website pages. |

## 8. Implementation-task dependencies

| Plan task | UI/UX this package must specify before coding |
|---|---|
| PTS-006 | C-S10 layout, empty/no-match, result row, link encoding |
| PTS-007 | C-S11 visitor: civil range, timezone label, no write controls, empty range |
| PTS-008 | C-S11 owner: choice and edit using returned `instants` / `originalStart` |
| PTS-009 | Which first-delivery files remain search-free |

PTS-001–PTS-005 are API. They do not need screens.

## 9. Risks

- Copying `CalendarForm` would show the visitor their own Calendar and raw ISO times.
- Adding `/search` without narrowing `forms.test.tsx` fails first-delivery tests (PTS-009).
- Treating owner `/u/:username` as a duplicate of S-07 with a second overlap filter would disagree with the API contract (civil `from`/`to`).
- A new visual direction for two pages would fork the running workspace. Reusing the running system without a confirmed brief would skip Gate 1.

## 10. Open questions (not decided here)

| ID | Question | Meanwhile |
|---|---|---|
| Q-S-01 | Do these two pages reuse the running workspace visual system, or does Stage 2 open a new Gate 1 page set? | Closed DEC-102: Direction W continues the running workspace. |
| Q-S-02 | Does signed-in chrome include a Search destination next to Calendar? | Accepted in Stage 1 (DEC-100): Search is a primary-nav destination. S-11 is not. |
| Q-S-03 | Initial `from`/`to` on C-S11 | Same open as first-delivery Q-04. The page still sends an explicit civil range. |
| Q-03 | Product title | Already “Personal Time” in `layout.tsx`. This slice does not reopen it unless the user asks. |

## 11. What later stages must not do

- Add sharing, teams, email, or logged-out public Calendar.
- Invent search modes beyond one field with DEC-096 order.
- Install CSS frameworks or token compilers.
- Edit the Implementation Plan without a presented and approved delta.
- Write application code.

## 12. Stop

This Stage 0 inspection is complete. Stages 1–9 for this slice are complete (DEC-100–DEC-108). Next: **separate explicit coding authorization** if the user wants PTS-001–PTS-010 implemented. Handoff alone is not that authorization.
