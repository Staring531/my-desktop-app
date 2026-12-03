# Design Review: Personal Time Desktop

- Stage: 7 — Independent Design Review Gate
- Date: 2026-11-26
- Status: Independent read-only review completed. Disposition **PASS with findings**. Findings UX-PTD-REV-001 through UX-PTD-REV-006 require no product decision. Primary designer dispositions below. Coding remains NOT AUTHORIZED.
- Reviewer: independent read-only UI/UX design reviewer ([Desktop Stage 7 review](69c6044b-937c-4699-b287-f0fb79315352)). Visual quality REVIEWED from screenshots (with capture-completeness limits on Gate 1 / Gate 2 images as filed).
- Package: Soft Signal shell-new surfaces under DEC-087–DEC-090. S-01–S-09 inherited; not redesigned.
- English is canonical. Translation: `08-design-review-zh.md`.

## Disposition summary

| ID | Severity | Product decision | Disposition |
|---|---|---|---|
| UX-PTD-REV-001 | major | no | Resolved. Re-captured full Gate 1 Soft Signal at 1280×800 via CDP; Stage 6 evidence row updated. |
| UX-PTD-REV-002 | major | no | Resolved. Re-captured full Gate 2 gallery at 1280×1300 via CDP; Stage 6 evidence row updated. |
| UX-PTD-REV-003 | major | no | Resolved. Stage 5 hi-fi and Gate 2 gallery statement markup aligned to Gate 1 `<h1 class="statement">`. Specs updated. |
| UX-PTD-REV-004 | minor | no | Resolved. Taste table annotates Soft Signal single message panel as approved posture; “no card stack” remains the intent. |
| UX-PTD-REV-005 | minor | no | Resolved. Added `primitive.space.panel-end` (`30px`); semantic `panel-padding-block-end` aliases it. |
| UX-PTD-REV-006 | minor | no | Resolved. Stages 4–5 and preview index/gallery status lines synced to Stage 6–7 progress. |

## Findings

### UX-PTD-REV-001

- Severity: major. Product decision: no.
- Affected: `previews/screenshots/gate1-soft-signal-wide-1280x900.png`; Stage 6 Gate 1 vs hi-fi check.
- Evidence: Prior Gate 1 capture clipped statement/support; full Soft Signal canvas centering could not be confirmed.
- Scenario: Stage 7 Gate 1 ↔ Stage 5 comparison from recorded evidence.
- Impact: Stage 6 PASS for that comparison was overstated relative to the stored Gate 1 file.
- Recommendation: Re-capture full Gate 1 Soft Signal; re-check Gate 1 vs hi-fi.
- Disposition: Applied 2026-11-26. New file `previews/screenshots/gate1-soft-signal-wide-1280x800.png` (CDP 1280×800). `13-visual-validation.md` updated.

### UX-PTD-REV-002

- Severity: major. Product decision: no.
- Affected: `previews/screenshots/gate2-gallery-wide-1280x900.png`; Gate 2 gallery specimen.
- Evidence: Prior gallery capture cropped; swatches and state-matrix sections not visible.
- Scenario: Stage 7 review of Gate 2 specimen evidence.
- Impact: Gallery evidence did not demonstrate matrix/swatches.
- Recommendation: Re-capture full Gate 2 gallery; update Stage 6 metadata.
- Disposition: Applied 2026-11-26. New file `previews/screenshots/gate2-gallery-wide-1280x1300.png` (CDP). `13-visual-validation.md` updated.

### UX-PTD-REV-003

- Severity: major. Product decision: no.
- Affected: Gate 1 `direction-b-ds01.html` vs Stage 5 `ds01-hifi.html` / Gate 2 gallery; DS-01 accessibility.
- Evidence: Gate 1 used `<h1>`; Stage 5/gallery used `<p class="statement">`.
- Scenario: Document outline / primary content semantics across the package.
- Impact: Heading level drifted between Gate 1 authority and later specimens.
- Recommendation: Align markup to Gate 1 heading, or document an approved exception.
- Disposition: Applied 2026-11-26. Specimens use `<h1 class="statement">`. Component/page specs state the failure statement is a single heading.

### UX-PTD-REV-004

- Severity: minor. Product decision: no.
- Affected: `09-visual-references.md` §2.7 Taste table vs Soft Signal panel.
- Evidence: “Prefer no cards…” could be read as forbidding Soft Signal’s bordered message panel.
- Scenario: Handoff reader interpreting Taste vs approved Soft Signal.
- Impact: Apparent Taste conflict with approved posture.
- Recommendation: Annotate Soft Signal single message panel as approved; keep no card-stack intent.
- Disposition: Applied 2026-11-26 in `09-visual-references.md` (+zh).

### UX-PTD-REV-005

- Severity: minor. Product decision: no.
- Affected: `tokens/design-tokens.json` `semantic.space.panel-padding-block-end`.
- Evidence: Raw `30px` without primitive alias.
- Scenario: Token taxonomy purity.
- Impact: One spacing role bypassed the primitive layer.
- Recommendation: Add primitive and alias, or document exception.
- Disposition: Applied 2026-11-26. `primitive.space.panel-end` = `30px`; semantic aliases it. `10-design-tokens.md` (+zh) updated.

### UX-PTD-REV-006

- Severity: minor. Product decision: no.
- Affected: Stages 4–5 docs; `previews/index.html`; gallery title; `09-visual-references.md` header.
- Evidence: Status still READY FOR USER REVIEW / “proposed” after Gates 1–2 and Stage 6.
- Scenario: Package coherence reading.
- Impact: Status drift; not a behavior change.
- Recommendation: Editorial sync.
- Disposition: Applied 2026-11-26.

## Screenshot / brief-fit (reviewer)

DS-01 hi-fi wide and narrow: Soft Signal brief adjectives and anti-goals PASS. Contrast record checked; no contrast finding. Electron runtime NOT REVIEWED (NOT RUN; coding not authorized).

## Notes

- No product decision was required.
- Re-review of material screenshot/markup changes may be requested before Stage 8 if the user wants a second independent pass; otherwise Stage 8 readiness may proceed after this disposition.
- Coding remains NOT AUTHORIZED.
