# Interaction Specifications: Personal Time Desktop

- Stage: 5 — High-Fidelity Visual Design and Interaction Specifications
- Date: 2026-11-26
- Status: Shell interactions included in Stage 6–7 package. No invented product rules beyond DEC-083 / TD-PT-4. Coding remains NOT AUTHORIZED. Stage 7 findings: `08-design-review.md`.
- Surfaces: DS-01 (visual); DS-02 / DS-03 (behavior). Website page interactions remain in `docs/ui-ux/personal-time/06-interaction-specifications.md`.
- State matrix: `10-design-tokens.md` §7 (DEC-090).
- English is canonical. Translation: `06-interaction-specifications-zh.md`.
- Q-02, Q-03, Q-04, DEC-038 stay open.

## I-D01 First-load shell failure

| Field | Contract |
|---|---|
| ID | I-D01 |
| Trigger | First load of resolved website origin is denied or fails |
| Presentation | Paint DS-01 Soft Signal (PTD-C01–PTD-C03) |
| Content rule | Show that the website could not be opened. Not an API `result`. Write no business data. No Calendar/Event rows. |
| User actions on DS-01 | None specified by TD. No retry, settings, or offline mode control is required or designed. |
| Keyboard | No focusable controls on DS-01 |
| Motion | None |
| Exit | Remains on DS-01 until a later successful product load path exists (implementation path later; not invented as UI here) |
| Trace | F-D01; DS-01; TD-PT-4; application design §4; error handling; PTD-005 |

## I-D02 Window lifecycle

| Field | Contract |
|---|---|
| ID | I-D02 |
| Trigger | Ready; second-instance; macOS activate with no window; all windows closed |
| Behavior | Ready → open one website-origin window. Second-instance → focus existing window (never a second product window). macOS activate with no window → open one website-origin window. All windows closed → quit on non-macOS; on macOS keep until user quits. |
| Failure branch | If the opened window’s first load fails → I-D01 / DS-01 |
| Dedicated UI | None |
| Trace | F-D02; DS-02; TD-PT-4; application design §1; PTD-003 |

## I-D03 Off-origin denial

| Field | Contract |
|---|---|
| ID | I-D03 |
| Trigger | Navigate, redirect, or window-open to a URL whose origin differs from the resolved website origin |
| Behavior | Deny the attempt. If a page is already shown, leave that page visible (no separate denial marketing screen). If the attempt is the first load, use I-D01 / DS-01. |
| Dedicated UI | None beyond DS-01 when first load |
| Trace | F-D03; DS-03; TD-PT-4; application design §2; PTD-004 |

## Out of scope interactions

| Item | Disposition |
|---|---|
| Website form submit / `result` display | Website package after successful load |
| AC-L13 login parity | Occurs on loaded S-04; no new shell interaction ID |
| Search / sharing / teams | Not in this desktop app |
| Invented recovery buttons on DS-01 | Not in TD; not designed |

## State coverage check

| Matrix row | Interaction coverage |
|---|---|
| Default / shell failure | I-D01 |
| Success on DS-01 | N/A — success leaves DS-01 |
| Pending / empty / warning / danger hue / control states | N/A per Gate 2 matrix |
