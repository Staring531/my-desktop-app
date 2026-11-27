# Implementation Readiness: Personal Time Desktop

- Stage: 8 — Implementation Readiness and User Approval
- Date: 2026-11-27
- Status: **APPROVED** by the user on 2026-11-27 (DEC-091). Approves §1 checks, §2 presentation acceptance, and §3 plan presentation delta for PTD-005. This approval does **not** authorize coding, `apps/` edits, dependency installs, or deployment. Stage 9 handoff: `15-handoff.md`.
- Package: Soft Signal shell-new surfaces under DEC-087–DEC-090. S-01–S-09 inherited (DEC-087). PRD section 2A / DEC-083–DEC-084; Technical Design DEC-085 / TD-PT-4; Implementation plan DEC-086 (PTD-001–PTD-010); presentation delta DEC-091.
- Prior gates: Stage 6 `13-visual-validation.md`; Stage 7 `08-design-review.md` PASS with findings UX-PTD-REV-001–006 all resolved; no product decisions.
- English is canonical. Translation: `14-implementation-readiness-zh.md`.
- Handoff: `15-handoff.md` (Stage 9).

## 1. Checks

| Check | Result | Status |
|---|---|---|
| AC-L13 | Mapped to F-D04: same account sees same Calendar/Event after login in the desktop cookie jar on loaded website pages. No new desktop screen. Verification planned as PTD-008 / PTD-010. | PASS (trace) |
| Section 2A / DEC-083 | Desktop matches current website first delivery; same functions and pages; search/sharing/teams out of this app. Host = Electron loads website origin (TD-PT-4). | PASS |
| Shell failure DS-01 / F-D01 / I-D01 | Soft Signal presentation approved (DEC-089/090). Specs: `04`–`06`, `11`, `12`, tokens. Wording: website could not be opened; not an API `result`; no business rows. | PASS |
| DS-02 lifecycle / F-D02 / I-D02 | Behavior only: one window; second-instance focus; macOS activate; quit rules. No dedicated screen. | PASS |
| DS-03 off-origin / F-D03 / I-D03 | Behavior only: deny off-origin; stay on current page when already shown; first load → DS-01. No denial marketing screen. | PASS |
| AC-P01–AC-P40 | Proven on inherited website surfaces only. This package does not redesign S-01–S-09 (DEC-087). Desktop shows those pages by loading the origin. | PASS (inherited; not redesigned) |
| AC-L01–AC-L12 | No destination in this desktop app (DEC-083). | PASS (out of scope) |
| Technical contracts | TD-PT-4: load `WEBSITE_ORIGIN` (or `http://127.0.0.1:3000`); no page copy; no preload; `window.desktop` undefined; session cookie in Electron jar for the website origin; shell failure not an API `result`; off-origin guards; team path retired. Aligns with PTD-001–PTD-007. | PASS |
| Tokens / components | Soft Signal `tokens/design-tokens.json` APPROVED (DEC-090); `tokenBaselineApproved` true; PTD-C01–PTD-C03. Website Agenda / indigo-violet workspace tokens not used as shell branding. | PASS |
| States | Approved matrix: failure shown; success/pending chrome/empty/warning/danger hue/control states N/A for DS-01 with rationale. | PASS |
| Findings | UX-PTD-REV-001–006 resolved; no open product decisions. | PASS |
| Accessibility | DEC-079 remains OPEN (no product accessibility standard). Design package records labels/landmark, statement as `<h1>`, decorative mark `aria-hidden`, focus N/A (no controls), and design-time contrast ratios in Stage 6. Not a certified audit. | PASS (with DEC-079 open noted) |
| Rendered evidence (design specimens) | Stage 6 screenshots present for Gate 1 Soft Signal, Stage 5 hi-fi (narrow + wide), Gate 2 gallery; contrast and brief-fit recorded. | PASS |
| Electron runtime visual evidence | Shell failure path in `apps/desktop`: **NOT RUN** until coding authorization and desktop build. Belongs to Coding & Testing. | NOT RUN (tracked) |
| Plan alignment | Behavior tasks PTD-001–PTD-010 already APPROVED (DEC-086). Soft Signal **presentation** for PTD-005 first-load failure approved and applied (DEC-091). | PASS (DEC-091) |

## 2. Presentation accepted (DEC-091)

- DS-01 Soft Signal painting and components as in `05-visual-design.md`, `11-component-specifications.md`, `12-page-specifications.md`, and `tokens/design-tokens.json` (`visualDirection`: `soft-signal`).
- Interactions I-D01 / I-D02 / I-D03 as in `06-interaction-specifications.md`.
- No interactive controls, recovery buttons, offline mode, Calendar/Event invention, or API `result` names on shell first-load failure.
- S-01–S-09 remain website authority; no desktop page redesign (DEC-087).
- Q-02, Q-03, Q-04, DEC-038 stay open; no product title invented for the shell.
- Scope vs Taste remain as recorded in `09-visual-references.md` (Soft Signal single message panel is approved Taste posture; not a card stack).

This acceptance is **not** coding authorization.

## 3. Plan delta — applied (DEC-091)

**Target task:** PTD-005 in `docs/technical/personal-time/desktop/10-implementation-plan.md`.

**Applied presentation guidance (behavior unchanged):**

- First-load shell failure **presentation** follows Soft Signal:
  - `docs/ui-ux/personal-time-desktop/05-visual-design.md`
  - `docs/ui-ux/personal-time-desktop/06-interaction-specifications.md` (I-D01)
  - `docs/ui-ux/personal-time-desktop/11-component-specifications.md` (PTD-C01–PTD-C03)
  - `docs/ui-ux/personal-time-desktop/12-page-specifications.md` (DS-01)
  - `docs/ui-ux/personal-time-desktop/tokens/design-tokens.json`
- Map Soft Signal tokens to **plain CSS custom properties** on the Electron shell failure surface. Do **not** add a token compiler or new styling dependency for this purpose.
- Do **not** reuse website Agenda tokens or website indigo/violet workspace identity as shell branding.
- Wording remains TD: show that the website could not be opened; that sentence is not an API `result`; write no business data; do not invent Calendar or Event rows.

**Not changed by this delta:** PTD-001–PTD-004, PTD-006–PTD-010 scope, API contracts, website page redesign exclusion, coding authorization rules.

**Disposition:** Applied to PTD-005 on 2026-11-27 after Stage 8 approval (DEC-091). Still not coding authorization.

## 4. After Stage 8 approval

| Item | Status |
|---|---|
| Stage 9 handoff | `15-handoff.md` (+zh) |
| Coding | Still requires **separate** explicit authorization |
| Electron runtime screenshots | NOT RUN until coding & desktop build |
| DEC-079 / Q-02 / Q-03 / Q-04 / DEC-038 | Remain open |

## 5. Gate record

| Item | Outcome |
|---|---|
| Stage 8 readiness (§1–§2) | Approved 2026-11-27 (DEC-091) |
| PTD-005 Soft Signal presentation delta (§3) | Approved and applied 2026-11-27 (DEC-091) |
| Coding | NOT AUTHORIZED |
