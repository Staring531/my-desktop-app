# Design System: Search and Username Calendar

- Stage: 9 — Handoff companion
- Date: 2026-12-02
- Status: Design-system overview after Stage 8 approval (DEC-108). **Not coding authorization.** Handoff: `15-handoff.md`.
- Package: S-10 `/search` and S-11 `/u/:username`. S-01–S-09 keep `docs/ui-ux/personal-time/`.
- English is canonical. Translation: `07-design-system-zh.md`.

## Purpose and status

A slice-level design contract for Search and Username Calendar, not a generalized component platform. Direction W and the token and component baseline were approved on 2026-12-02 (DEC-102, DEC-103). High-fidelity painting and interactions were accepted the same day (DEC-105). Stage 8 and the plan presentation delta were approved the same day (DEC-108). This overview does not authorize application code.

## Governance

- Visual Direction is approved before final token values. Gate 1 authority is `previews/direction-w.html` (DEC-102). Direction N is not a token or painting source.
- Primitive, semantic, and component token layers are documented in `10-design-tokens.md` and machine-readable `tokens/design-tokens.json` (`tokenBaselineApproved` true, DEC-103).
- Core component contracts are documented in `11-component-specifications.md` (PTS-C01–PTS-C06).
- Pages use approved semantic/component tokens and approved components; deviations require rationale and disposition (`05-visual-design.md` §6, `10-design-tokens.md` §7).
- English documents are canonical; matching Chinese translations must stay aligned.
- Changes affecting multiple pages require impact analysis and updates to affected specifications.
- Scope constraints and Taste constraints are listed separately in `09-visual-references.md` and `15-handoff.md`. Only Scope binds a later redesign.

## Token layers

1. **Primitive:** raw palette, spacing, type, radius, border, elevation, motion, and sizing values extracted from Direction W.
2. **Semantic:** purpose-based aliases such as canvas/surface/text/border/focus/status/action.
3. **Component:** workspace, field, button, person-row, and occurrence-card aliases that reference semantic tokens.

Page specifications should reference semantic or component tokens, not raw primitive values. At coding time, map these tokens to existing `apps/website/app/globals.css` custom properties. Do not add a token compiler or a new styling dependency.

There is one light theme. No dark values and no theme-preference token exist.

## Component patterns

Only the components required by S-10 and S-11: PTS-C01 workspace page; PTS-C02 button; PTS-C03 text field (`q`, From, To); PTS-C04 person result; PTS-C05 occurrence card; PTS-C06 result and timezone. Reuse first-delivery `TextField` / `CommandButton` / `Result` / `Guarded` where they already match. Do not reuse `CalendarForm` unchanged.

Every text-entry and selection control maps to a named field component. A selection component owns both its closed control and its open list.

## Accessibility baseline

Keyboard operation and logical focus order; visible focus; programmatic labels; words for public/private/skipped/`choice_required`/shared failures (never color alone); `aria-current` on Search only while on S-10; decorative rail icons. DEC-079 leaves the product accessibility standard open. Field edge `#d8dfeb` on `#ffffff` is **1.34:1 FAIL** vs non-text 3:1 and stays tracked (DEC-106).

## Validation

Validate token references, missing/undefined tokens, undocumented raw values, component reuse, variant/state coverage, and cross-page consistency. Design-artifact rendered evidence is in `13-visual-validation.md`. Runtime screenshot comparison of `apps/website` with the Gate 1 page set belongs to Coding & Testing after separate coding authorization.
