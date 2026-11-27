# Implementation Plan: Personal Time Desktop

- Stage: 6 — Implementation Planning
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26 as the personal-time desktop implementation baseline (DEC-086). This approval does not authorize application code, package installation, CI changes, deletion of application code, deployment, or a production host.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A, APPROVED (DEC-084, 2026-11-26). Behavior is DEC-083.
- Design authority: `docs/technical/personal-time/desktop/00-repository-analysis.md` through `09-test-strategy.md` and `docs/technical/personal-time/desktop/technical-decisions/log.md`, APPROVED by the user on 2026-11-26 (DEC-085), including TD-PT-4.
- Review disposition: `docs/technical/personal-time/desktop/reviews/architecture-review.md` and `docs/technical/personal-time/desktop/reviews/technical-design-review.md` record TDR-DESK-001, TDR-DESK-002, and TDR-DESK-101 through TDR-DESK-106 as addressed. This plan implements that approved text.
- This document does not change the PRD or the Technical Design. It does not replace `docs/technical/personal-time/10-implementation-plan.md`, which remains the server/website first-delivery plan. Desktop work for AC-L13 is planned here, not as a deferred row of that earlier plan.
- Server authority for business rules remains TD-PT-1, TD-PT-2, and TD-PT-3 in `docs/technical/personal-time/`. This delivery adds no API route and no website page.

## Approval record

- Section 2A of the personal-time PRD remains APPROVED. DEC-084 records the user's approval on 2026-11-26. Behavior is DEC-083. No PRD quality audit reviewed section 2A.
- The user explicitly approved the complete personal-time desktop technical design on 2026-11-26. DEC-085 records that approval. TD-PT-4 remains confirmed. Findings TDR-DESK-001, TDR-DESK-002, and TDR-DESK-101 through TDR-DESK-106 remain addressed.
- The user explicitly confirmed this implementation plan on 2026-11-26. DEC-086 records that confirmation. The confirmation accepts PTD-001 through PTD-010, the dependencies in section 3, the milestones in section 5, the open items in section 6, the risks in section 7, and the deferred work in section 8. It does not change the PRD or the Technical Design, and it does not authorize application code.
- The user approved UI/UX Stage 8 Implementation Readiness and the Soft Signal **presentation** delta for PTD-005 on 2026-11-27 (DEC-091). That delta is recorded under PTD-005 below. It does not change PTD-001–PTD-004 or PTD-006–PTD-010 scopes, and it does not authorize application code.
- Coding still requires a separate authorization after UI/UX handoff for this delivery. Loading the existing website pages does not authorize a website redesign.
- Observed code at planning time: `apps/desktop/src/main/index.ts` still calls `createCoordinator` and `createFileStore`, registers `desktop:*` IPC, sets a preload, and loads `ELECTRON_RENDERER_URL` or `renderer/index.html`. `apps/desktop/src/preload/index.ts` exposes `window.desktop`. `apps/website/next.config.mjs` rewrites `/api` to `API_ORIGIN` or `http://127.0.0.1:4000`. `apps/website/lib/api.ts` uses a relative URL with `credentials: 'include'`. This planning stage changes none of those files.

## 1. Epics

The default order is PTD-001 through PTD-010. A later task starts after the tasks it lists as prerequisites. Section 3 names the only parallel splits.

| Epic | Tasks | Approved work |
|---|---|---|
| E1 Shell entry and origin | PTD-001 – PTD-003 | Resolve `WEBSITE_ORIGIN`, open one window with no preload, and replace the process lifecycle so ready / second-instance / activate / quit follow the approved personal-time path without `focusWriter`, coordinator, or store. |
| E2 Navigation and shell failure | PTD-004 – PTD-005 | Deny off-origin navigation, redirects, and new windows; deny unused permissions; show the shell failure sentence on first-load failure. |
| E3 Retire team product path | PTD-006 | Make the retired team busy/free product unreachable from this delivery's runtime. Document delete versus unreachable carefully. Do not invent team product behavior. |
| E4 Verification and docs | PTD-007 – PTD-010 | Desktop checks from `09-test-strategy.md`, including AC-L13, `WEBSITE_ORIGIN` documentation, and the acceptance gate. |

Search, sharing, teams, another person's Calendar, a production host, session lifetime, password policy, and website page redesign are out of this plan.

## 2. Task rules

Every task is limited to the approved desktop design and section 2A. A task is done only when its verification passes and its done criteria hold.

The API remains the authority for every AC-P result. The desktop window loads the existing website. It does not copy the pages, does not add a second API client, does not open `team-record.json` as a product store, and does not invent a session length.

Tests follow `docs/technical/personal-time/desktop/09-test-strategy.md`. Server and website proofs of AC-P01 through AC-P40 stay in the earlier personal-time suite. This plan does not reimplement those business checks inside Electron.

Design references point at `docs/technical/personal-time/desktop/`. TD-PT-4 is in `docs/technical/personal-time/desktop/technical-decisions/log.md`.

Package installs, application code, build-config edits, and test changes belong to these tasks and wait for a separate implementation authorization. This plan does not perform them.

## 3. Dependencies and parallel work

| Task | Needs first | May proceed beside |
|---|---|---|
| PTD-001 | None | None as code. Docs wording for the variable may be drafted with PTD-009 after this task defines the resolution rule. |
| PTD-002 | PTD-001 | None. The window loads the resolved origin. |
| PTD-003 | PTD-002 | PTD-004 once a window exists to attach listeners. Default order keeps lifecycle before guards only when a shared helper is cleaner; either order is valid after PTD-002. |
| PTD-004 | PTD-002 | PTD-003. |
| PTD-005 | PTD-002, PTD-004 | PTD-003 and PTD-006 once the window can report first-load failure. |
| PTD-006 | PTD-003 | PTD-004 and PTD-005. The product entry must already be the personal-time lifecycle before the team path is retired from that entry. |
| PTD-007 | PTD-001 through PTD-006 | PTD-009. |
| PTD-008 | PTD-003, PTD-006 | PTD-007 for non-cross-client shell checks. AC-L13 needs the website and API running at the configured origins. |
| PTD-009 | PTD-001 | PTD-002 through PTD-008. |
| PTD-010 | PTD-001 through PTD-009 | None. |

Integration boundaries:

- Desktop shell tests boot or drive `@app/desktop`. They do not re-assert AC-P01 through AC-P40 business rules already covered by `@app/api` and `@app/website`.
- AC-L13 uses the running website and API. It logs in inside the desktop cookie jar and compares Calendar and Event rows with the same account in the browser. It does not import the system browser's cookies.
- No task adds a search, sharing, team, or other-calendar route or page.
- No task selects a production host or a mail provider.
- No task changes `apps/api` business rules, PostgreSQL schema, or the TD-PT-3 cookie contract.
- No task redesigns website pages. Presentation stays the current website first delivery.
- `team-record.json` is not personal-time data. No task migrates it or syncs it to the API.

## 4. Tasks

### PTD-001 — Resolve WEBSITE_ORIGIN

- Epic: E1
- Scope: In `apps/desktop`, add the approved origin resolution used by the personal-time window. When `WEBSITE_ORIGIN` is set, accept only an absolute `http:` or `https:` URL that yields an origin with a host. A value with no host, a `file:` URL, or any other scheme is invalid. An invalid or absent value resolves to `http://127.0.0.1:3000`. Do not load the invalid value. Do not select a production host.
- Design: `05-application-design.md` section 2; `06-security-and-access-control.md`; TD-PT-4; TDR-DESK-103.
- PRD: Supports DEC-083 page parity and AC-L13 by pointing the window at the website origin. No acceptance criterion is fully met in this task alone.
- Prerequisites: None.
- Deliverables: The origin resolver and its unit tests.
- Verification: A valid `http` origin and a valid `https` origin resolve to their origins. Absent, empty, `file:`, host-less, and other-scheme values resolve to `http://127.0.0.1:3000` and are not retained as the load target.
- Done when: Those cases pass without opening a BrowserWindow.

### PTD-002 — Personal-time window without preload

- Epic: E1
- Scope: Open one `BrowserWindow` that loads the resolved website origin from PTD-001. The window has no preload. `contextIsolation` is true, `nodeIntegration` is false, and `sandbox` is true. Do not call `createCoordinator` or `createFileStore`. Do not register `desktop:*` IPC handlers. Do not set `webPreferences.preload`. Do not load `apps/desktop/src/renderer/index.html`. Do not honor `ELECTRON_RENDERER_URL` as a product path. The loaded page must not receive `window.desktop`.
- Design: `02-architecture.md` section 2; `05-application-design.md` sections 1 and 2; TDR-DESK-002; TDR-DESK-101.
- PRD: DEC-083 same pages; supports AC-L13 once login is possible through that origin.
- Prerequisites: PTD-001.
- Deliverables: The window-open path in the personal-time Electron entry.
- Verification: After open, the window's loaded URL origin is the resolved website origin. The BrowserWindow construction used for this path has no preload path. The process on this path does not call `createCoordinator`, `createFileStore`, or register `desktop:*` handlers.
- Done when: Those checks pass for the personal-time entry path.

### PTD-003 — Process lifecycle without focusWriter

- Epic: E1
- Scope: Replace the personal-time entry lifecycle so it matches `05-application-design.md` section 1. Ready opens one window that loads the resolved website origin. A second instance focuses the existing window and does not open a second product window. On macOS activate with no window, open one window that loads the resolved website origin. When all windows are closed, quit on non-macOS; on macOS keep the process until the user quits. There is no `focusWriter`. There is no second-instance handler that opens the retired team product. Single-instance lock behavior that already exits when the lock is not acquired may remain.
- Design: `05-application-design.md` section 1; TDR-DESK-101.
- PRD: Section 2A runtime for the desktop app. Supports AC-L13 by keeping one personal-time window on the website origin.
- Prerequisites: PTD-002.
- Deliverables: The updated owner/entry lifecycle and its tests.
- Verification: Ready opens one website-origin window. Second-instance focuses that window and does not call a writer focus path. Activate with zero windows opens one website-origin window. All-closed quits off macOS and does not quit on macOS. No test requires `focusWriter`, coordinator, or `team-record.json` for this path.
- Done when: Those lifecycle cases pass on the personal-time entry.

### PTD-004 — Navigation and window-open guards

- Epic: E2
- Scope: On the personal-time window, attach `will-navigate`, `will-redirect`, and `setWindowOpenHandler` so every URL whose origin differs from the resolved website origin is denied. A denied load leaves the current page visible when a page is already shown. Do not allow off-origin new windows.
- Design: `05-application-design.md` section 2; `06-security-and-access-control.md`; TDR-DESK-102.
- PRD: Protects DEC-083 page parity by keeping the shell on the website origin.
- Prerequisites: PTD-002.
- Deliverables: The navigation and window-open denial wiring, and tests that attempt off-origin navigation or a new window.
- Verification: An off-origin navigation is denied and leaves the current page. An off-origin redirect is denied. An off-origin window-open attempt is denied. Same-origin navigation to the resolved website origin is not denied by these guards.
- Done when: Those denial cases pass.

### PTD-005 — Unused permissions and first-load shell failure

- Epic: E2
- Scope: Deny permission requests the website first delivery does not need. If the first load of the resolved website origin is denied or fails, show that the website could not be opened. That sentence is not an API `result`. The shell writes no business data and does not invent a Calendar or Event. When pages have loaded, failed API requests continue to show the result the website already shows, including `operation_failed`.
- Design: `05-application-design.md` sections 2 and 4; `08-error-handling-and-observability.md`; TDR-DESK-102.
- Presentation (approved with UI/UX Stage 8 on 2026-11-27, DEC-091): First-load shell failure painting follows Soft Signal in `docs/ui-ux/personal-time-desktop/`: `05-visual-design.md`, `06-interaction-specifications.md` (I-D01), `11-component-specifications.md` (PTD-C01–PTD-C03), `12-page-specifications.md` (DS-01), and `tokens/design-tokens.json` (`visualDirection` `soft-signal`). Map those Soft Signal tokens to plain CSS custom properties on the Electron shell failure surface. Do not add a token compiler or a new styling dependency for this purpose. Do not reuse website Agenda tokens or website indigo/violet workspace identity as shell branding (`docs/ui-ux/personal-time/tokens/` is not the shell source). Wording remains the TD sentence above; do not invent an API `result` name or Calendar/Event rows.
- PRD: Supports section 2A without adding offline mode or a new failure vocabulary.
- Prerequisites: PTD-002, PTD-004.
- Deliverables: Permission denial wiring, the shell failure sentence for first-load failure (Soft Signal presentation when implementing the visible surface), and tests for those cases.
- Verification: An unused permission request is denied. A failed or denied first load shows the shell sentence and leaves API rows unchanged. The shell does not emit an API `result` name of its own.
- Done when: Those cases pass.


### PTD-006 — Retire the team product path for this delivery

- Epic: E3
- Scope: Make the retired team busy/free product unreachable from this delivery's product runtime. The personal-time Electron entry is the only product entry. It must not import or call `createCoordinator`, `createFileStore`, the `desktop:*` IPC registration path, or the preload that exposes `window.desktop` as a product bridge. It must not load the retired renderer as a product page and must not leave a selectable team mode.

  Delete versus unreachable: rewriting the product entry so those modules are never called is required. Deleting the now-unreferenced team modules, preload product bridge, and renderer team UI is allowed when that is the cleanest way to keep them off the product path. Leaving unreferenced files on disk is also allowed only if they are not imported by the product entry, not registered as this delivery's product load path, and not reopened by a personal-time delivery test. Do not migrate `team-record.json`. Do not sync it to the API. Do not invent replacement team product behavior. Historical team PRD acceptance coverage is outside section 2A; remove or stop running assertions that would reinstate the retired path in this delivery's default suite.
- Design: `00-repository-analysis.md` sections 1 and 3; `02-architecture.md` sections 1, 2, and 5; `05-application-design.md` section 1; DEC-083; TDR-DESK-002; TDR-DESK-101.
- PRD: Section 2A retirement of the desktop team product; DEC-083.
- Prerequisites: PTD-003.
- Deliverables: Product entry and build wiring that keep only the personal-time path reachable, plus a short note in the task verification of whether retired modules were deleted or left unreferenced.
- Verification: Starting the personal-time entry does not call `createCoordinator` or `createFileStore`, does not register `desktop:*` handlers, opens no preload bridge, and does not load `renderer/index.html` or honor `ELECTRON_RENDERER_URL` as a product path. In the loaded page, `window.desktop` is undefined. No personal-time delivery test reopens a team mode.
- Done when: Those unreachability checks pass, and the chosen delete-or-unreferenced disposition is recorded in the verification notes for the change.

### PTD-007 — Shell checks from the desktop test strategy

- Epic: E4
- Scope: Add the desktop checks named in `09-test-strategy.md` except the AC-L13 cross-client case, which is PTD-008. Cover: after ready, the loaded URL origin is the resolved website origin; the process does not call `createCoordinator`, `createFileStore`, or register `desktop:*`, and the window has no preload; `window.desktop` is undefined in the loaded page; the loaded page has no search, sharing, team, or other-calendar control; off-origin navigation or new-window attempts are denied and leave the current page or show the shell failure sentence; an invalid `WEBSITE_ORIGIN` uses `http://127.0.0.1:3000` and does not load that invalid value; a failed first load shows the shell sentence and leaves API rows unchanged.
- Design: `09-test-strategy.md`; TDR-DESK-106.
- PRD: DEC-083 page list; supports AC-L13 readiness without replacing AC-P proofs.
- Prerequisites: PTD-001 through PTD-006.
- Deliverables: The shell and runtime tests for those checks.
- Verification: Each row above has a passing assertion. Business AC-P failures remain covered by existing API and website tests and are not reimplemented here.
- Done when: The non-AC-L13 desktop checks in `09-test-strategy.md` pass.

### PTD-008 — AC-L13 cross-client check

- Epic: E4
- Scope: With the website and API running at the configured origins, prove AC-L13. Log in as the same account in the desktop window. Create an Event in the website and read it in the desktop window. Create an Event in the desktop window and read it in the website. Use the desktop cookie jar, not the system browser jar. Do not import browser cookies. Do not open `team-record.json`.
- Design: `01-technical-requirements.md` AC-L13 row; `02-architecture.md` section 2; `09-test-strategy.md` AC-L13 row; TDR-DESK-001.
- PRD: AC-L13.
- Prerequisites: PTD-003, PTD-006. The website and API first delivery must already be runnable.
- Deliverables: The cross-client verification for AC-L13.
- Verification: An Event saved in the browser is visible to the same account in the desktop window after login there. An Event saved in the desktop window is visible to the same account in the website. The two clients do not share one browser cookie jar.
- Done when: AC-L13 passes under those conditions.

### PTD-009 — Document WEBSITE_ORIGIN

- Epic: E4
- Scope: Document `WEBSITE_ORIGIN` for local desktop use: valid absolute `http:` or `https:` origin, fallback `http://127.0.0.1:3000`, and the existing website rewrite to `API_ORIGIN` or `http://127.0.0.1:4000`. Prefer an `@app/desktop` env example or package/README note that matches repository conventions. Do not select or document a production host as chosen. Do not invent additional product configuration beyond the approved design.
- Design: TD-PT-4; `02-architecture.md` section 1; `05-application-design.md` section 2.
- PRD: Supports running the section 2A desktop app against the current website.
- Prerequisites: PTD-001.
- Deliverables: The env example or package documentation update.
- Verification: A reader can set a valid origin or rely on the fallback. Invalid-scheme guidance matches PTD-001. No production host is named as selected.
- Done when: That documentation exists and matches the approved resolution rule.

### PTD-010 — Acceptance gate

- Epic: E4
- Scope: Map the desktop checks and AC-L13 onto PTD-001 through PTD-009. Record one run of the applicable root quality commands after the desktop tests exist. Do not remove unrelated package flags outside `@app/desktop` unless a desktop script change is required for these tests to be real evidence. Do not select a production host, a mail provider, or a deployment.
- Design: `09-test-strategy.md`; repository root `pnpm test`, `pnpm typecheck`, `pnpm lint`, and `pnpm build` where they apply to this package.
- PRD: AC-L13; DEC-083 runtime constraints covered by the desktop checks.
- Prerequisites: PTD-001 through PTD-009.
- Deliverables: The acceptance mapping, any required `@app/desktop` test-script honesty fix, and one recorded command run.
- Verification: The desktop checks in `09-test-strategy.md` pass, including AC-L13. `window.desktop` remains undefined on the product path. Off-origin denial and invalid-origin fallback pass. Search, sharing, team, and other-calendar controls remain absent. Section 6 stays unresolved. No production host was selected.
- Done when: Those commands and checks pass with the desktop tests included, and this plan still does not authorize deployment.

## 5. Milestones

| Milestone | Tasks | Exit |
|---|---|---|
| M1 Origin and window | PTD-001 – PTD-003 | The personal-time entry opens one sandboxed window on the resolved website origin, with the approved lifecycle and without coordinator, store, preload, or `focusWriter`. |
| M2 Shell guards | PTD-004 – PTD-005 | Off-origin navigation and new windows are denied, unused permissions are denied, and first-load failure shows the shell sentence. |
| M3 Team path retired | PTD-006 | The retired team product is unreachable from this delivery's runtime; `window.desktop` is undefined on the product path. |
| M4 Desktop gate | PTD-007 – PTD-010 | Desktop test-strategy checks and AC-L13 pass, `WEBSITE_ORIGIN` is documented, and the acceptance commands are recorded. |

## 6. Open items this plan does not decide

No task may choose these. They stay unresolved.

| Item | Why it stays open | What implementation does |
|---|---|---|
| DEC-023: username characters and length, password composition, proof lifetimes, changing the account email | The PRD leaves them open. The desktop app adds no policy. | Load the existing website pages. Add no password, proof-lifetime, or email-change rule. |
| DEC-038 session length | The PRD sets no length. TD-PT-3 and the desktop design add no duration. | Keep Electron's cookie jar for the website origin. Follow Chromium session-cookie discard rules. Add no lifetime task. |
| DEC-079 performance, availability, and accessibility | The PRD sets no target. | Add no response-time, availability, or accessibility standard task for the shell. |
| Production website origin / packaged public host | Architecture leaves hosting unselected. DEC-085 does not authorize a production host. | Use `WEBSITE_ORIGIN` or `http://127.0.0.1:3000`. Add no production-host task. |
| Mail provider and database hosting | Unchanged from the server/website plan. | Desktop does not select them. |
| Website clock-label and doubled-time presentation limits | Inherited from the current website. | Desktop shows what the website already shows. Add no separate clock label and invent no third instant. |

No product decision is required to execute this plan if the approved design remains unchanged.

## 7. Risks

| Risk | Why it matters | Plan response |
|---|---|---|
| Residual preload or IPC on the personal-time path | `window.desktop` or `team-record.json` would reopen the retired product. | PTD-002 and PTD-006 forbid preload, coordinator, store, and `desktop:*`. PTD-007 asserts `window.desktop` is undefined. |
| Treating `ELECTRON_RENDERER_URL` or the local renderer as the product | Page parity would break from the website. | PTD-002 and PTD-006 make the resolved website origin the only product load path. |
| Invalid `WEBSITE_ORIGIN` loading `file:` or another scheme | The shell would leave the intended origin. | PTD-001 and PTD-007 enforce the allowlist and fallback. |
| Default window-open or redirect leaving the origin | The shell could show non-website content. | PTD-004 denies off-origin navigation, redirects, and new windows. |
| Reimplementing AC-P business rules in Electron | A second authority would drift from the API. | Shell tests stay in `09-test-strategy.md`. AC-P proofs remain on API and website suites. |
| Editing the server/website plan in place | Would mix two deliveries and obscure AC-L13 ownership. | This separate plan owns desktop work. The earlier plan's deferred desktop row is superseded for planning purposes by this file. |
| Assuming plan approval authorizes coding | Lifecycle rules require separate coding authorization. | Status remains DRAFT / READY FOR USER REVIEW until the user confirms the plan, and coding still waits for a later explicit authorization. |

## 8. Deferred and out-of-scope work

These are confirmed later or explicitly excluded. They are not tasks here.

| Later or excluded work | Criteria / note | When |
|---|---|---|
| Search and another person's public Calendar | AC-L01, AC-L02, AC-L03, AC-L12 | After the first website delivery; not in this desktop app |
| Sharing links | AC-L04, AC-L11 | After the first website delivery; not in this desktop app |
| Teams, invitations, and team Calendars | AC-L05 through AC-L11 | After the first website delivery; DEC-021 remains confirmed there |
| Production host / packaged public deployment | Unauthorized by DEC-085 and this plan | Separate authorization |
| Website page redesign or a second page copy | Forbidden by TD-PT-4 | Not a task |
| Session lifetime, password policy, proof lifetime | DEC-038, DEC-023 | Remain open |
| Server/website first-delivery plan edits | `docs/technical/personal-time/10-implementation-plan.md` | Left unchanged; desktop delivery is planned in this file |

Cross-reference only: section 8 of `docs/technical/personal-time/10-implementation-plan.md` still lists a deferred desktop client row written before DEC-083 and DEC-085. Desktop implementation planning for AC-L13 now lives in this document. Prefer this file over that deferred row. This plan does not edit that earlier file.

## 9. Acceptance traceability

| Criteria or check | Tasks |
|---|---|
| DEC-083 / section 2A same pages via website origin | PTD-001, PTD-002, PTD-003, PTD-006, PTD-007 |
| Loaded URL origin is resolved `WEBSITE_ORIGIN` or fallback | PTD-001, PTD-002, PTD-007 |
| No preload; no coordinator; no file store; no `desktop:*` | PTD-002, PTD-006, PTD-007 |
| `window.desktop` undefined | PTD-002, PTD-006, PTD-007 |
| Ready / second-instance focus / macOS activate / quit rules | PTD-003 |
| Off-origin navigation, redirect, and window-open denial | PTD-004, PTD-007 |
| Unused permissions denied; first-load shell failure sentence | PTD-005, PTD-007 |
| Invalid `WEBSITE_ORIGIN` fallback | PTD-001, PTD-007 |
| No search, sharing, team, or other-calendar control | PTD-007 |
| AC-L13 | PTD-008, PTD-010 |
| `WEBSITE_ORIGIN` documentation | PTD-009 |
| Desktop acceptance gate | PTD-010 |
| AC-P01 – AC-P40 | Unchanged proofs in the server/website suite. Desktop shows those pages; it does not reimplement the business tests. |
| AC-L01 – AC-L12 | Deferred. No task. |

## 10. Definition of done

The personal-time desktop delivery is planned completely when all of the following hold:

- PTD-001 through PTD-010 are finished in the dependency order in section 3, including the parallel splits that section allows.
- The desktop checks in `09-test-strategy.md` pass, including loaded URL origin, undefined `window.desktop`, off-origin denial, invalid-origin fallback, absent later-delivery controls, shell failure on first-load failure, and AC-L13.
- The personal-time product entry does not call `createCoordinator`, `createFileStore`, or register `desktop:*`, has no preload, and does not use `team-record.json` as a product store.
- No task has added search, sharing, teams, another Calendar, a production host, a session length, a password rule, a second page copy, or a new API client.
- `apps/api` business contracts and website page redesign remain outside this plan's deliverables.
- The user has not yet approved this implementation plan. Writing application code still requires plan confirmation and a separate coding authorization. Until those authorizations, this document remains a plan only.

## 11. Authorization

This plan is DRAFT / READY FOR USER REVIEW. It is not APPROVED. Implementation is not authorized. Confirmation of this plan, if given later, would still not authorize application code, package installation, CI changes, deletion of application code, or deployment. Coding starts only when the user says so separately after the required lifecycle gates.
