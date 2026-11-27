# Visual Validation: Personal Time Desktop

- Stage: 6 — Design-System and Visual Validation
- Date: 2026-11-26
- Status: **Stage 6 record complete for the shell package.** Design-artifact checks and browser-rendered DS-01 evidence are recorded below. This is **not** independent review (Stage 7), **not** Electron runtime verification of `apps/desktop`, and **not** coding authorization.
- Package scope: shell-new surfaces under DEC-087. In-scope visual surfaces: DS-01 Soft Signal (Gate 1 `direction-b-ds01.html`, Stage 5 `ds01-hifi.html`, Gate 2 gallery specimen). S-01–S-09 are inherited and are **not** re-validated here.
- Authority: Gate 1 Soft Signal (DEC-089); Gate 2 tokens / state matrix / PTD-C01–PTD-C03 (DEC-090); Stages 4–5 specs.
- English is canonical. Translation: `13-visual-validation-zh.md`.
- Screenshots: `previews/screenshots/`.

## 1. Design-artifact checks

| Check | Result | Evidence | Status |
|---|---|---|---|
| Token file | Soft Signal baseline approved; aliases resolve; website indigo/violet not adopted | `tokens/design-tokens.json` `meta.status` APPROVED, `visualDirection` `soft-signal`, `tokenBaselineApproved` true, `gate2Decision` DEC-090 | PASS |
| Gate 1 page vs hi-fi | Same statement, support line, accent mark, soft panel, cool-neutral canvas; hi-fi cites approved CSS variables; statement is `<h1 class="statement">` on both after UX-PTD-REV-003 | `previews/direction-b-ds01.html` vs `previews/ds01-hifi.html`; full CDP shots `gate1-soft-signal-wide-1280x800.png` and `ds01-hifi-wide-1280x800.png` | PASS (re-checked after Stage 7) |
| Components | PTD-C01 / C02 / C03 only; website PT-C not redefined | `11-component-specifications.md`; gallery specimen | PASS |
| Wireframe / page / interaction | DS-01 structure matches Soft Signal; no inventing recovery controls; DS-02/DS-03 behavior-only | `04-wireframes.md`, `12-page-specifications.md`, `05-visual-design.md`, `06-interaction-specifications.md` | PASS |
| State matrix | Failure shown; listed control states N/A for DS-01 | `10-design-tokens.md` §7; no hover/focus/danger chrome on DS-01 | PASS |
| Traceability | F-D01 / DS-01 / I-D01 / PTD-C* / TD-PT-4 / PTD-005 | Stage 1–5 docs | PASS |
| Arbitrary values | Product DS-01 painting uses approved semantic/component token values; preview-bar meta is specimen chrome only | `ds01-hifi.html` `:root` maps to approved JSON; EX: preview-bar uses `#7a8491` / `#d7dde5` labeled non-product | PASS with documented specimen exception |
| Window behavior | Narrow keeps inline padding; statement wraps; no horizontal overflow of message | CDP layout at 390×844: `overflowX: false`; panel width 342 | PASS |

## 2. Rendered evidence

Renderer: Chromium via Cursor browser tooling against a local static server of `previews/` (HTTP). Not Electron `apps/desktop`. No new screenshot package was installed in the repository.

| File | Subject | Viewport metadata | Notes |
|---|---|---|---|
| `previews/screenshots/ds01-hifi-wide-1280x800.png` | Stage 5 hi-fi DS-01 | 1280×800, DPR 1, `Page.captureScreenshot` after `Emulation.setDeviceMetricsOverride` | Product statement fully visible; Soft Signal panel centered |
| `previews/screenshots/ds01-hifi-narrow-390x844.png` | Stage 5 hi-fi DS-01 | 390×844, DPR 1, mobile metrics, CDP capture | Statement and support fully visible; no horizontal clip |
| `previews/screenshots/gate1-soft-signal-wide-1280x800.png` | Gate 1 Soft Signal authority | 1280×800, DPR 1, CDP (re-captured Stage 7 for UX-PTD-REV-001) | Full statement/support visible; centered Soft Signal panel |
| `previews/screenshots/gate2-gallery-wide-1280x1300.png` | Gate 2 component gallery | 1280×1300, DPR 1, CDP (re-captured Stage 7 for UX-PTD-REV-002) | Banner, swatches, state matrix, live specimen, elevation/motion visible |

Electron shell first-load failure at runtime: **NOT RUN** (requires coding authorization and desktop app build). Comparison of implementation to this page set belongs to Coding & Testing.

## 3. Contrast measurements

Method: sRGB relative luminance, WCAG 2.x contrast formula, from approved primitive values. Treat message panel as solid white `#ffffff` for the translucent panel (conservative for text). These are measured design values for the approved pairs; they are not a certified third-party audit.

| Pair | Foreground | Background | Ratio | Criterion used | Result |
|---|---|---|---|---|---|
| Failure statement on panel | `#151a22` | `#ffffff` | **17.46:1** | WCAG AA normal text ≥ 4.5:1 | PASS |
| Failure support on panel | `#5a6573` | `#ffffff` | **5.93:1** | AA normal ≥ 4.5:1 | PASS |
| Failure statement on canvas-end | `#151a22` | `#f5f6f8` | **16.15:1** | AA normal ≥ 4.5:1 | PASS |
| Failure support on canvas-end | `#5a6573` | `#f5f6f8` | **5.48:1** | AA normal ≥ 4.5:1 | PASS |
| Failure statement on canvas-top | `#151a22` | `#e8eef4` | **14.94:1** | AA normal ≥ 4.5:1 | PASS |
| Accent mark on panel | `#3d5a73` | `#ffffff` | **7.22:1** | Non-text UI component ≥ 3:1 | PASS |
| Focus indicator | — | — | — | DS-01 has no interactive controls (state matrix N/A) | N/A |

DEC-079 leaves accessibility standard open for the product. Ratios above are recorded against common WCAG AA reference thresholds for design validation only.

## 4. Brief-fit check (from screenshots)

Checked against `09-visual-references.md` §2 (DEC-089) using `ds01-hifi-wide-1280x800.png` and `ds01-hifi-narrow-390x844.png`.

| Brief item | Result | Note |
|---|---|---|
| Quiet | PASS | Calm field; no promotional energy |
| Direct | PASS | One clear failure statement |
| Honest | PASS | Shell wording; not an API `result` |
| Spare | PASS | Mark + statement + support only |
| Steady | PASS | Soft interruption, not splash/onboarding |
| Anti-goal: marketing splash | PASS | No hero, CTA cluster, or welcome pitch |
| Anti-goal: second product IA | PASS | No rail or desktop destinations |
| Anti-goal: team / busy-free | PASS | Absent |
| Anti-goal: invented Calendar/Event rows | PASS | Explicitly denied in support line |
| Anti-goal: shell-invented API result names | PASS | No `login_rejected` / similar |
| Anti-goal: redesign S-01–S-09 | PASS | Only DS-01 |

## 5. Limitations

- Preview-bar links and “Stage 6 evidence…” copy on the specimen HTML are design-tooling chrome, not product UI. Update the specimen footer after this record if desired; product contracts remain PTD-C01–C03 without that bar.
- Gallery status language cleaned after Stage 7 (UX-PTD-REV-006).
- Independent UI/UX design review: **run** — see `08-design-review.md` (PASS with findings; findings resolved).
- Runtime Electron screenshot of PTD-005 failure path: **NOT RUN**.

## 6. Disposition

Stage 6 design validation for the personal-time-desktop shell package is complete. Stage 7 independent review ran; UX-PTD-REV-001–006 were resolved without product decisions. Electron runtime visual verification remains deferred until coding authorization.

Coding remains **NOT AUTHORIZED**. Next: Stage 8 Implementation Readiness when the user requests it.
