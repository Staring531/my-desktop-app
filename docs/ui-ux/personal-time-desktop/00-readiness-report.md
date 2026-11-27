# UI/UX Stage 0 Readiness Report — Personal Time Desktop

- Stage: 0 — Readiness Analysis
- Date: 2026-11-26
- Status: **Stage 0 accepted by the user on 2026-11-26 (DEC-087).** Page-reuse deviation accepted the same day (`00-deviation-page-reuse.md`). No visual direction is chosen here. Coding is not authorized.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A, APPROVED (DEC-084, 2026-11-26). Behavior is DEC-083.
- Design authority: `docs/technical/personal-time/desktop/00` through `09`, `technical-decisions/log.md`, APPROVED (DEC-085, 2026-11-26), including TD-PT-4.
- Plan authority: `docs/technical/personal-time/desktop/10-implementation-plan.md` — **APPROVED** (DEC-086, 2026-11-26).
- Package: `docs/ui-ux/personal-time-desktop/`. This package does not overwrite `docs/ui-ux/personal-time/` (website first delivery) or `docs/ui-ux/` (retired team desktop product).
- Workflow: `docs/process/UI_UX_DESIGN.md` v3.0.0; engineering standard `docs/ui-ux/ENGINEERING-STANDARD.md` v1.2.0-draft.
- English is canonical. `00-readiness-report-zh.md` is the translation.

## 1. What this stage is

This is an inspection of approved product and technical baselines, the existing website UI/UX package, and repository evidence for the personal-time **desktop shell**. Analysis only.

Per TD-PT-4 and DEC-083, the desktop delivery is an Electron window that **loads the existing website**. Pages remain the website first delivery. The shell does not copy pages, does not add a second API client, and does not redesign website presentation.

No visual brief, direction, token value, wireframe, or interaction specification is decided here. The Implementation Plan is not edited. No dependency is installed. No application file is changed.

## 2. Approval and input check

| Input | Status | What Stage 0 may use |
|---|---|---|
| PRD section 2A | APPROVED, DEC-084 | Same functions and same pages as the current website first delivery; AC-L13 data rule; search / sharing / teams / other Calendar out of this desktop app |
| Behavior | DEC-083 | Team busy/free desktop retired; personal-time website pages are the product pages |
| Desktop Technical Design | APPROVED, DEC-085 | TD-PT-4: Electron loads website; no page copy; shell failure sentence; origin guards; lifecycle; separate cookie jar |
| Implementation Plan | **APPROVED** (DEC-086) | Sequencing reference for PTD-001–010. Plan approval is not coding authorization |
| Website UI/UX package | Existing under `docs/ui-ux/personal-time/` | Reusable authority for inherited page surfaces S-01–S-09; not rewritten by this Stage 0 |
| Coding | NOT AUTHORIZED | UI/UX readiness does not authorize application code |

## 3. Product / surface scope

| In scope for this desktop delivery | Out of scope |
|---|---|
| One Electron product window that loads the resolved website origin | A second copy of website pages in the Electron renderer |
| Inherited website pages: register, verify, cancel registration, login, recovery, calendar, event, account | Search, another person's Calendar, sharing links, teams (AC-L01–AC-L12) |
| Shell-only first-load failure sentence when the website origin does not load | Offline mode; inventing Calendar or Event data in the shell |
| Window lifecycle (ready, second-instance focus, macOS activate, quit rules) | Selecting a production host or packaged public origin |
| Off-origin navigation / redirect / new-window denial (leave current page when already shown) | New business rules, password/session policy, or API routes |
| AC-L13: same account sees the same Calendar and Events after login in the desktop cookie jar | Migrating or opening `team-record.json` as product data |

## 4. Scope constraints versus Taste constraints (section 4A)

### 4.1 Scope constraints (binding; from approved PRD / Technical Design)

- Desktop matches the current website first delivery: same functions, same pages (DEC-083, DEC-084, section 2A).
- TD-PT-4: Electron loads the website; no page copy; no desktop business store; no `team-record.json` as personal-time data.
- API remains the authority for every AC-P result. The shell does not invent an API `result` name.
- First-load failure shows that the website could not be opened; that sentence is not an API `result` (`05-application-design.md` §4; `08-error-handling-and-observability.md`).
- Navigation, redirects, and new windows stay on the resolved website origin; off-origin attempts are denied; a denied load leaves the current page visible when a page is already shown.
- Window has no preload; `contextIsolation` true; `nodeIntegration` false; `sandbox` true; `window.desktop` must be undefined on the product path.
- Session is TD-PT-3 cookie in Electron's own jar for the website origin; no import of the system browser jar; DEC-038 session length stays open — do not invent a lifetime.
- Search, sharing, teams, and another person's Calendar have no desktop surface.
- DEC-023, DEC-079, Q-02, Q-03, and Q-04 stay open; this package must not invent answers for them.
- Inherited website presentation and business limits travel with the loaded pages (including tracked gaps such as AC-P14 / AC-P36 clock label and GAP-PT-01 / AC-P23).

### 4.2 Taste constraints

**Empty / provisional until a Stage 2 visual brief.**

No Taste constraint is recorded for this desktop package at Stage 0. Website visual Taste (Agenda historical, later Web redesign draft, density, rails, cards, color) belongs to `docs/ui-ux/personal-time/` and the running website. This desktop package does not adopt or supersede those Taste decisions for pages, because pages are reused, not redesigned here.

Any shell-failure presentation preference (typography, density, chrome) waits for a confirmed brief if the user requires Stages 1–8 for shell surfaces.

## 5. Candidate IA and screen inventory

### 5.1 Inherited website pages (not redesigned in this package)

Authority remains `docs/ui-ux/personal-time/` structural baseline (accepted 2026-11-25) and the running `apps/website` routes. Desktop shows these by loading the origin; it does not fork them.

| ID | Surface | Path (website) | Desktop role |
|---|---|---|---|
| S-01 | Register | `/register` | Inherited |
| S-02 | Verify | `/verify` | Inherited |
| S-03 | Cancel registration | `/register/cancel` | Inherited |
| S-04 | Log in | `/login` | Inherited |
| S-05 | Start recovery | `/recovery` | Inherited |
| S-06 | Complete recovery | `/recovery/complete` | Inherited |
| S-07 | Own Calendar | `/calendar` | Inherited |
| S-08 | Event | `/events/new`, `/events/:id` | Inherited |
| S-09 | Account | `/account` | Inherited |

Website IA note (inherited): unsigned destinations stay reachable without a session; guarded destinations show `logged_out` with no Calendar or Event. Desktop inherits that behavior through the loaded pages.

### 5.2 Shell-only surfaces (new for desktop)

| Candidate ID | Surface | When it appears | What it may show | Must not show |
|---|---|---|---|---|
| DS-01 | First-load shell failure | First load of the resolved website origin is denied or fails | The approved meaning: the website could not be opened | An API `result` name; Calendar/Event rows; offline mode; invented business data |
| DS-02 | Process / window lifecycle | Ready, second-instance, macOS activate with no window, all-windows-closed | No dedicated page; behavior is window open/focus/quit | A second product window on second-instance; `focusWriter`; team product entry |
| DS-03 | Off-origin denial (in-session) | Off-origin navigate / redirect / window-open while a page is already shown | Leave the current website page visible; no separate product screen required by TD | A new destination; loading the denied URL |

Permission denials for unused permissions are security behavior. TD does not require a dedicated user-visible permission UI for the website first delivery.

### 5.3 Navigation shell

There is **no desktop-only navigation chrome** in the approved Technical Design. In-product navigation remains the website's own links among S-01–S-09. The Electron shell is a single BrowserWindow host, not a multi-destination desktop shell with its own IA destinations beyond DS-01–DS-03.

## 6. Initial AC → flow / screen / interaction mapping

Focus: what is **new** for desktop versus what is **inherited** from the website.

### 6.1 New for desktop (shell / cross-client)

| Criteria or contract | Desktop surface / behavior | Notes |
|---|---|---|
| DEC-083 / section 2A page parity | Window loads website origin; S-01–S-09 | No second page design |
| AC-L13 | Same account after login in desktop jar; Calendar/Event parity with website | Cross-client; not a new page |
| Shell first-load failure | DS-01 | PTD-005; not an API `result` |
| Off-origin denial | DS-03 (or stay on current page) | PTD-004; if first load fails → DS-01 |
| Window lifecycle | DS-02 | PTD-003 |
| No preload / `window.desktop` undefined | Runtime constraint | PTD-002, PTD-006, PTD-007 |
| Invalid `WEBSITE_ORIGIN` fallback | Origin resolution → load `http://127.0.0.1:3000` | PTD-001; no user-facing settings UI in scope |

### 6.2 Inherited (website ACs; desktop shows by loading pages)

| Criteria | Where visible in desktop | Desktop design work |
|---|---|---|
| AC-P01 – AC-P40 | S-01–S-09 via loaded website | **None for page redesign.** Proofs stay in website/API suites; desktop shows the same pages |
| AC-L01 – AC-L12 | Nowhere | Out of this desktop app |

Tracked website gaps (GAP-PT-01 / AC-P23; AC-P14 / AC-P36 clock label; Q-02 / Q-03 / Q-04) remain website/product/technical open items. Desktop inherits the website's current presentation limits and must not invent closures.

## 7. Reusable-asset inventory

| Asset | Location | Reuse for desktop |
|---|---|---|
| Website UI/UX package (IA, flows, inventory, tokens, components, pages, handoff) | `docs/ui-ux/personal-time/` | **Primary authority for page surfaces.** Do not overwrite. Desktop package references; does not fork page specs unless the user later requires it |
| Website App Router pages | `apps/website/app/**` (`/register`, `/verify`, `/register/cancel`, `/login`, `/recovery`, `/recovery/complete`, `/calendar`, `/events/new`, `/events/[id]`, `/account`) | Loaded as product UI |
| Website components / styles | `apps/website/components/*`, `apps/website/app/globals.css`, `apps/website/lib/api.ts` | Unchanged by TD-PT-4; desktop does not copy them into the renderer |
| Website document title | `apps/website/app/layout.tsx` — `Personal Time` | Inherited; Q-03 remains open as a product question and is not closed here |
| Electron main / preload / renderer (current) | `apps/desktop/src/main/index.ts`, `preload/`, `renderer/` | Current code still starts the **retired team** path (coordinator, `team-record.json`, preload, `window.desktop`, local renderer). Personal-time delivery **replaces** that product path per TD; retired UI is not a personal-time visual source |
| Retired team desktop UI package | `docs/ui-ux/` (non–personal-time) | **Not** authority for personal-time desktop pages or shell failure copy beyond historical contrast |
| Shell failure UI | Not present in repository today | Must be designed (scoped) before implementation authorization if user-visible presentation is required beyond the TD sentence |

## 8. Platform and window constraints (from Technical Design)

| Constraint | Source |
|---|---|
| One product BrowserWindow loading resolved `WEBSITE_ORIGIN` or `http://127.0.0.1:3000` | TD-PT-4; `05-application-design.md` §2 |
| No preload; sandbox; contextIsolation; no Node in page; no `desktop:*` IPC on product path | Architecture §2; application design §2 |
| Ready opens one website-origin window; second instance focuses existing; macOS activate with no window opens one; all-closed quits except macOS keep-until-quit | Application design §1 |
| Off-origin navigate / redirect / window-open denied | Application design §2; security design |
| First-load failure → shell sentence only | Application design §4; error handling |
| Cookie jar is Electron's for the website origin; SameSite=Lax session cookie rules unchanged | Architecture §2; TD-PT-3 |
| No approved minimum window size, breakpoint, or desktop-only responsive grid in the desktop TD | Observed retired team window defaults to 1200×800 in current main — **not** adopted as a personal-time Taste or Scope constraint without user decision |
| No offline mode; assumes website and API are running at configured origins | Architecture §5 |
| No production host selected | DEC-085; TD-PT-4 |

## 9. Implementation-task dependencies (PTD-001–010)

Plan status: **APPROVED (DEC-086).** Task IDs are sequencing references. Plan approval is not coding authorization.

| Task | UI/UX relevance |
|---|---|
| PTD-001 | Origin resolution — no page UI |
| PTD-002 | Window loads website — inherits website pages; no page redesign |
| PTD-003 | Lifecycle — DS-02 behavior; no dedicated page |
| PTD-004 | Off-origin guards — DS-03 / stay on page |
| PTD-005 | **DS-01 shell failure sentence** — only new user-visible shell surface |
| PTD-006 | Retire team path — removes retired renderer as product UI; not a personal-time redesign |
| PTD-007 | Shell tests including failure sentence and absent later-delivery controls |
| PTD-008 | AC-L13 cross-client check — no new screen |
| PTD-009 | `WEBSITE_ORIGIN` docs — not a product screen |
| PTD-010 | Acceptance gate — verification, not design |

UI/UX for inherited pages does not add plan tasks. Any plan delta for shell-failure presentation would be proposed later for user approval, not silently applied.

## 10. Risks and open questions

### 10.1 Risks

| Risk | Impact | Mitigation direction (not a decision) |
|---|---|---|
| Treating desktop as a full page redesign | Violates TD-PT-4 and DEC-083 | Keep pages website-first; design only shell-new surfaces |
| Using retired team renderer tokens/components as personal-time authority | Wrong product visual system | Do not reuse `docs/ui-ux/tokens` / team renderer as personal-time page authority |
| Inventing shell failure chrome beyond the TD sentence without a brief | Taste presented as Scope | Brief first if Stages 1–8 cover DS-01 |
| Assuming plan confirmation or UI/UX Stage 0 acceptance authorizes coding | Lifecycle violation | Separate coding authorization still required |
| Website visual package in flux (Agenda superseded for Web redesign per handoff) while desktop requires page parity | Desktop shows whatever the website currently is | Page parity tracks the website; desktop does not freeze a second design |
| Silent closure of Q-02 / Q-03 / Q-04 / DEC-038 | Product invention | Leave open; inherit website handling |

### 10.2 Open questions (do not invent answers)

| Item | Owner | Desktop Stage 0 disposition |
|---|---|---|
| Q-02 mail message layout | Product / website UI | Wait; not designed for desktop separately |
| Q-03 product title | Product | Wait; website title currently `Personal Time` in layout metadata; not closed here |
| Q-04 initial calendar `from`/`to` | Product / website UI | Wait; inherit website empty-range behavior |
| DEC-038 session length | Product | Wait; Chromium session-cookie discard only |
| DEC-023 password/proof/email-change policy | Product | Wait |
| DEC-079 accessibility / performance targets | Product | Wait; no new desktop a11y standard invented |
| Implementation Plan confirmation | User | **Confirmed (DEC-086)** |
| Whether shell failure needs full Stages 1–8 vs a scoped deviation | User | **Deviation accepted (DEC-087; `00-deviation-page-reuse.md`)** |

## 11. Recommendation (not approval)

### 11.1 Full System-First redesign of pages?

**No.** A full System-First redesign of S-01–S-09 for desktop is **not** needed. TD-PT-4 and DEC-083 require reuse of the website pages. Visual authority for those pages remains the website UI/UX package and the running website, not a parallel desktop page set.

### 11.2 What still needs UI/UX Stages 1–8?

| Surface | Recommended UI/UX work |
|---|---|
| S-01–S-09 | **Reuse.** Do not re-run Gate 1–5 page design for desktop. Trace as inherited. |
| DS-01 shell failure | **Needs design coverage** (structure, presentation of the approved sentence, state, and any rendered evidence the workflow requires for that surface) before implementation claims a designed failure UI |
| DS-02 / DS-03 | Mostly behavioral; no separate marketing shell. Document in inventory/flows; no page redesign |
| AC-L13 | Verification, not a new screen |

### 11.3 Proposed workflow deviation (for user decision — not invented approval)

**Recommendation for user decision:**

1. Treat `docs/ui-ux/personal-time/` (and the running website) as **Gate 1 / page visual authority for inherited pages** inside this desktop delivery.
2. Limit remaining personal-time-desktop UI/UX Stages 1–8 to **shell-new surfaces**, primarily **DS-01** (first-load failure), plus documentation of lifecycle and off-origin denial behavior.
3. Record that deviation (rationale, affected screens, risk, approver, review date) per `ENGINEERING-STANDARD.md` §1 item 4 if the user accepts it.
4. Do **not** treat this Stage 0 report, a reviewer PASS, or plan existence as that approval.

If the user rejects the deviation, the alternative is a full desktop System-First pass that still must not invent a second page copy that conflicts with TD-PT-4 — that conflict would need an explicit product/technical change, which this Stage 0 does not propose.

## 12. Disposition after user review

- Stage 0 readiness: **accepted** (DEC-087).
- Workflow deviation §11.3: **accepted** (DEC-087; `00-deviation-page-reuse.md`).
- Implementation Plan: **confirmed** (DEC-086).
- Q-02, Q-03, Q-04, and DEC-038 remain **open**.
- Coding remains **NOT AUTHORIZED**.

## 13. Next stage

Stage 1 structural baseline for shell-new surfaces (DS-01 primary; DS-02 / DS-03 documented). Inherited S-01–S-09 stay referenced, not redesigned. Coding still needs a later separate authorization.
