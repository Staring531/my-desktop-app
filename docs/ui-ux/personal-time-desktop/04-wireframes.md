# Wireframes: Personal Time Desktop

- Stage: 4 — Wireframes and Page Specifications
- Date: 2026-11-26
- Status: Stage 4 structure accepted into the Stage 6–7 package. Low-fidelity structure for DS-01 only. Not application code. Coding remains NOT AUTHORIZED. Stage 7 findings: `08-design-review.md`.
- Authority: Gate 1 Soft Signal (DEC-089); Gate 2 tokens + PTD-C01–PTD-C03 (DEC-090); Stage 1 structural baseline (DEC-088); page-reuse deviation (DEC-087).
- Page contracts: `12-page-specifications.md`. Hi-fi painting: `05-visual-design.md`. Interactions: `06-interaction-specifications.md`.
- English is canonical. Translation: `04-wireframes-zh.md`.
- Text sketches are the editable source. No image is the source of truth for Stage 4.
- Q-02, Q-03, Q-04, DEC-038 stay open. No product title. No recovery button invented (TD does not require one).

## Shared shell notes

- One Electron product window. Soft Signal DS-01 uses PTD-C01 (canvas) → PTD-C02 (message panel) → optional PTD-C03 (accent mark).
- **No interactive controls on DS-01.** No Tab order among buttons, no focus ring among fields, no primary action. Keyboard: no in-surface control focus targets; the main landmark carries an accessible name.
- Responsive-to-window: center the panel; keep window padding; panel max width from tokens; statement wraps; no horizontal clip of the message.
- Motion: none (approved).

## DS-01 First-load shell failure

Actor: person starting the app when the website origin cannot load. Flow: F-D01. Trace: TD-PT-4; application design §4; error handling; PTD-005; DEC-083 host.

```text
+----------------------------------------------------------+
| PTD-C01 soft atmospheric canvas (full window)            |
|                                                          |
|              +------------------------------+            |
|              | PTD-C03 mark (optional)       |            |
|              | STATEMENT                    |  PTD-C02   |
|              | The website could not        |            |
|              | be opened.                   |            |
|              | support line (short)         |            |
|              +------------------------------+            |
|                                                          |
| (no buttons · no calendar rows · no API result name)     |
+----------------------------------------------------------+
```

Hierarchy: statement first, support second, mark decorative only. Denied first load and failed first load share this one sketch (approved state matrix).

Focus / keyboard: no focusable controls. Do not invent Retry, Open settings, or Offline calendar actions.

## DS-02 Process / window lifecycle (behavior only — no screen)

No wireframe page. Ready opens one website-origin window; second-instance focuses the existing window; macOS activate with no window opens one; all-windows-closed follows platform quit rules. Never a second product window; never the retired team path. If that open’s first load fails → DS-01.

Trace: F-D02; TD-PT-4; application design §1; PTD-003.

## DS-03 Off-origin denial (behavior only — no screen)

No dedicated denial marketing wireframe. Deny off-origin navigate / redirect / window-open. If a page is already shown, leave it visible. If the attempt is the first load, show DS-01 (same sketch as above).

Trace: F-D03; TD-PT-4; application design §2; PTD-004.

## Inherited website surfaces (reference only)

S-01–S-09 are not sketched here. Authority remains `docs/ui-ux/personal-time/04-wireframes.md` and the running website (DEC-087).

## Not drawn

| Item | Disposition |
|---|---|
| Recovery / retry controls | Not required by TD |
| Product title lockup | Q-03 open |
| Calendar / Event sample rows | Forbidden |
| Website form `result` chrome on DS-01 | Forbidden |
| Search / sharing / teams | Out of desktop scope |
