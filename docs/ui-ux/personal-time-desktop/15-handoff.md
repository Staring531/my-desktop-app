# UI/UX Handoff: Personal Time Desktop

- Stage: 9 — Handoff
- Date: 2026-11-27
- Status: Handoff prepared after Stage 8 approval (DEC-091). **This handoff is NOT coding authorization.** Wait for separate explicit user authorization before any `apps/` edit, package install, CI change, deletion of application code, or deployment.
- Package: `docs/ui-ux/personal-time-desktop/` — Soft Signal shell-new surfaces under DEC-087–DEC-091.
- Plan: Soft Signal presentation delta applied to PTD-005 in `docs/technical/personal-time/desktop/10-implementation-plan.md` (DEC-091). Behavior baseline remains DEC-086.
- English is canonical. Translation: `15-handoff-zh.md`.
- Electron runtime screenshots of the shell failure path: **NOT RUN** until coding authorization and desktop build.

## 1. Package index (approved artifacts)

| Document | Role |
|---|---|
| `00-deviation-page-reuse.md` | DEC-087 page-reuse deviation |
| `00-readiness-report.md` | Stage 0 |
| `01-information-architecture.md` | Stage 1 IA (DEC-088) |
| `02-user-flows.md` | F-D01–F-D04 (DEC-088) |
| `03-screen-inventory.md` | DS-01–DS-03; S-01–S-09 inherited (DEC-088) |
| `04-wireframes.md` | DS-01 low-fi structure |
| `05-visual-design.md` | Soft Signal hi-fi painting |
| `06-interaction-specifications.md` | I-D01, I-D02, I-D03 |
| `08-design-review.md` | Stage 7 PASS; UX-PTD-REV-001–006 resolved |
| `09-visual-references.md` | Brief + Soft Signal Gate 1 (DEC-089) |
| `10-design-tokens.md` + `tokens/design-tokens.json` | Soft Signal baseline (DEC-090) |
| `11-component-specifications.md` | PTD-C01–PTD-C03 (DEC-090) |
| `12-page-specifications.md` | DS-01 page contract |
| `13-visual-validation.md` | Stage 6 evidence + contrast + brief-fit |
| `14-implementation-readiness.md` | Stage 8 APPROVED (DEC-091) |
| `previews/direction-b-ds01.html` | Gate 1 Soft Signal authority |
| `previews/ds01-hifi.html` | Stage 5 token-aligned hi-fi |
| `previews/gate2-component-gallery.html` | Gate 2 specimen |
| `previews/screenshots/` | Stage 6/7 rendered evidence |

Website pages S-01–S-09 remain under `docs/ui-ux/personal-time/` (DEC-087).

## 2. Scope constraints (binding)

| Constraint | Source |
|---|---|
| Desktop matches website first delivery; same pages; no search/sharing/teams in this app | DEC-083 / section 2A |
| Electron loads website origin (TD-PT-4); no page copy; no preload; cookie in Electron jar | DEC-085 / TD-PT-4 |
| Only DS-01 is a new user-visible shell surface in this package | DEC-087; Stage 1 |
| DS-02 / DS-03 are behavior-only; no dedicated marketing or denial screens | TD-PT-4; Stage 1 |
| S-01–S-09 inherited; do not redesign in this package | DEC-087 |
| First-load failure: website could not be opened; not an API `result`; no business rows | TD; PTD-005 |
| One product window; no second window; retired team path unreachable | TD-PT-4; PTD-003/006 |
| AC-L13: same account → same Calendar/Event after desktop login | PRD; PTD-008 |
| Q-02, Q-03, Q-04, DEC-038, DEC-079 remain open | PRD / decisions |

## 3. Taste constraints (supersedable by a later approved page set)

| Preference | Notes |
|---|---|
| Soft Signal (Direction B) is the Gate 1 visual authority | DEC-089 |
| Cool-neutral atmospheric canvas + single bordered message panel (PTD-C02); not a card stack | Soft Signal / DEC-089–090 |
| Spare geometric accent mark; no splash illustration or marketing CTA cluster | Brief / Soft Signal |
| Light surfaces only; no theme switch invented | Brief Taste; PRD has no theme preference |
| Motion none (0ms); reduced-motion identical by omission | DEC-090 tokens |
| One shared failure presentation for denied or failed first load | Aligned with TD sentence sameness |

## 4. Plan delta applied

Applied to **PTD-005** only in `docs/technical/personal-time/desktop/10-implementation-plan.md` on 2026-11-27 (DEC-091):

- Soft Signal presentation sources: `05-visual-design.md`, `06` I-D01, `11` PTD-C01–C03, `12` DS-01, `tokens/design-tokens.json`
- Map Soft Signal tokens to plain CSS custom properties on the Electron shell failure surface
- No token compiler / new styling dependency for this purpose
- Do not reuse website Agenda tokens or indigo/violet workspace identity as shell branding
- TD wording and behavior (permissions, no API `result` invention) unchanged
- PTD-001–004 and PTD-006–010 scopes unchanged

## 5. Implementation notes (when coding is separately authorized)

- Consume Soft Signal semantic/component tokens for DS-01; map to CSS custom properties.
- Statement is a single heading (`<h1 class="statement">`); support is secondary text; accent mark is decorative (`aria-hidden`).
- No interactive controls or recovery UX on DS-01 unless a later TD/product change requires them.
- After successful first load, website pages and their visual authority govern presentation.
- Compare runtime Electron shell failure to Gate 1 / Stage 5 specimens during Coding & Testing; Stage 6 Electron evidence is currently **NOT RUN**.

## 6. Still not authorized

- Application code in `apps/`
- Dependency installation, CI changes, deployment, production host
- Deletion of application code (except as later authorized under PTD-006 rules when coding is authorized)
- PRD or Technical Design redesign beyond the approved PTD-005 presentation delta
- Closing Q-02, Q-03, Q-04, DEC-038, or DEC-079 by invention

## 7. Next ask

**Separate, explicit coding authorization** is required before implementation of PTD-001–PTD-010 (including Soft Signal painting under PTD-005). This handoff alone is not that authorization.
