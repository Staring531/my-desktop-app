# Component Specifications: Personal Time Desktop

- Stage: 3 — Design Tokens and Core Component System, User Approval Gate 2
- Date: 2026-11-26
- Status: **APPROVED** by the user on 2026-11-26 (DEC-090) with the Soft Signal token baseline and state matrix. Coding remains NOT AUTHORIZED.
- Token source: `tokens/design-tokens.json` (`10-design-tokens.md`)
- Visual authority: `previews/direction-b-ds01.html` (DEC-089 Soft Signal)
- Screens: DS-01 only for new shell UI. DS-02 / DS-03 remain behavior-only. S-01–S-09 are inherited (DEC-087); this file does **not** redefine website `PT-C01`–`PT-C10`.
- Identifiers use the `PTD-C` prefix so they stay distinct from website `PT-C` components.
- English is canonical. Translation: `11-component-specifications-zh.md`.
- Specimen: `previews/gate2-component-gallery.html`.

Shared rules: DS-01 has no interactive controls. There is no Tab order among buttons, no hover face, and no focus ring token. The main region exposes an accessible name (for example “Shell failure”). Status is never color alone: the failure sentence is required text. The shell does not invent API `result` strings.

## PTD-C01 Shell failure surface

The Electron window content area when first load of the website origin is denied or fails (DS-01).

**Anatomy**
- Full-window canvas with Soft Signal atmospheric gradient (`component.shell-failure-surface.canvas-start` → `canvas-end`)
- Centered content slot for PTD-C02
- Window padding from component tokens

**Variants / states**
| State | Behavior |
|---|---|
| Shown (failure) | Soft Signal canvas + centered PTD-C02. This is the only product state for DS-01. |
| Not shown | Website pages loaded successfully; PTD-C01 is not painted. |

**Out of scope for this component:** navigation rail, form fields, calendar rows, retry controls not specified by TD, marketing splash, second window chrome.

**Accessibility:** one main landmark with an accessible name describing shell failure. No decorative animation.

**Resizing:** panel stays centered; max width from tokens; narrow windows keep inline padding and wrap statement text without horizontal clip of the message.

**Trace:** F-D01; DS-01; TD-PT-4; application design §4; PTD-005.

## PTD-C02 Failure message panel

The Soft Signal focal message region inside PTD-C01.

**Anatomy**
1. Optional PTD-C03 accent mark
2. Statement line (required): the website could not be opened — markup is a single `<h1 class="statement">` aligned to Gate 1 (UX-PTD-REV-003)
3. Support line (optional short restatement): e.g. that no calendar or event data was loaded; may clarify this is a shell message, not a website form result — without inventing recovery UX or API `result` names

**Tokens:** `component.failure-message-panel.*`

**Variants / states**
| State | Behavior |
|---|---|
| Default / failure | Soft panel, border, inset elevation, statement + support as on the approved page |
| Hover / focus / disabled / pending / selected | **N/A** — no controls inside the panel |

**Anti-patterns**
- Do not list fake events or offline mode
- Do not style as website `login_rejected` / danger form chrome
- Do not add primary action buttons unless a later approved TD/product change requires them

**Accessibility:** the statement heading is the primary readable content; support is secondary. Mark is decorative when present (`aria-hidden`).

**Trace:** F-D01; DS-01; error handling doc.

## PTD-C03 Accent mark

Minimal non-brand geometric bar above the statement on Soft Signal.

**Anatomy:** single horizontal bar (`component.accent-mark.*`)

**States:** static decorative only. `aria-hidden="true"`. No interactive states.

**Anti-patterns:** calendar grid, logo, wordmark, brand violet/indigo fill copied from the website workspace.

**Trace:** Soft Signal Taste (DEC-089 page set).

## Not in this inventory

| Item | Disposition |
|---|---|
| Website PT-C01–PT-C10 | Unchanged; authority `docs/ui-ux/personal-time/11-component-specifications.md` |
| Buttons, fields, rows, dialogs | Not part of DS-01 shell surface |
| DS-02 / DS-03 dedicated screens | Behavior only; no components |
| Product title lockup | Q-03 open |

## Gate 2 decision record

PTD-C01, PTD-C02, and PTD-C03 were approved with the Soft Signal token baseline and state matrix on 2026-11-26 (DEC-090). See `10-design-tokens.md` §9.
