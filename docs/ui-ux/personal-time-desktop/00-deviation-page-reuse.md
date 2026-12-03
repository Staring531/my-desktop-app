# Deviation Record — Page Reuse for Personal Time Desktop

- Standard: `docs/ui-ux/ENGINEERING-STANDARD.md` §1 item 4
- Workflow: `docs/process/UI_UX_DESIGN.md` v3.0.0
- Decision: DEC-087
- Date: 2026-11-26
- Approver: User (explicit acceptance of Stage 0 items 1 and 2)
- Status: ACCEPTED
- Expiry / review: Review if DEC-083 / TD-PT-4 change, or if the user requires a desktop-specific page redesign
- This record does not authorize application code

## Rationale

TD-PT-4 and DEC-083 require the desktop window to load the existing website pages. A second Gate 1 openable page set for S-01–S-09 would duplicate page design and risk drift from the running website.

## Affected screens / components

| Item | Treatment under this deviation |
|---|---|
| S-01–S-09 website pages | Visual and interaction authority remains `docs/ui-ux/personal-time/` and the running website. Not redesigned in this package. |
| DS-01 first-load shell failure | Remains in scope for Stages 1–8 in this package. |
| DS-02 lifecycle, DS-03 off-origin denial | Documented as behavior; no separate marketing shell. |
| Full desktop Gate 1 page set for S-01–S-09 | Skipped for this delivery. |
| Visual brief / page set / state matrix / rendered evidence for inherited pages | Satisfied by the website package for those pages; shell-new surfaces still follow the workflow for what this package designs. |

## Risk

| Risk | Acceptance |
|---|---|
| Desktop inherits website visual gaps and open questions | Accepted. Page parity tracks the website. |
| Shell failure designed without a full multi-page Gate 1 set | Accepted. Only DS-01 is a new user-visible shell surface. |
| Later website redesign changes what desktop shows | Accepted. TD-PT-4 loads the website; desktop does not freeze a second copy. |

## Acceptance evidence

- User message on 2026-11-26 accepting Stage 0 readiness, the page-reuse deviation, and the implementation plan.
- DEC-087 in `docs/product/03-decision-log.md`.
- Stage 0 report: `docs/ui-ux/personal-time-desktop/00-readiness-report.md`.
