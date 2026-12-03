# Design Review: Search and Username Calendar

- Stage: 7 — Independent Design Review Gate
- Date: 2026-12-02
- Status: Independent read-only review completed. Disposition **PASS with findings**. UX-PTS-REV-003 confirmed as DEC-106. Designer-only findings UX-PTS-REV-001, 002, 004–010 applied 2026-12-02 and **CLOSED** on material re-review. UX-PTS-REV-013 applied in `13-visual-validation.md` §5. UX-PTS-REV-014 confirmed DEC-107 and **CLOSED** on focused re-review ([014 close-out](82747d8c-e368-4b25-8721-60c6cc4c9b01)). UX-PTS-REV-011 applied to the plan at Stage 8 (DEC-108). UX-PTS-REV-012 remains optional. Coding remains NOT AUTHORIZED.
- Reviewer: independent read-only UI/UX design reviewer. Original: [Search Stage 7 review](c2256bac-b8db-407b-8fb3-9733e1439313). Material re-review: [Search Stage 7 re-review](a6aa49d2-8016-4991-b275-69093ee4ec2c). Visual quality **REVIEWED**.
- Package: S-10 `/search` and S-11 `/u/:username` under DEC-094–DEC-105. S-01–S-09 inherited; not redesigned. Direction N not selected.
- English is canonical. Translation: `08-design-review-zh.md`.

## Disposition summary

| ID | Severity | Product decision | Disposition |
|---|---|---|---|
| UX-PTS-REV-001 | major | no | Applied 2026-12-02. Gallery: two instants; quiet Submit choice; unready Show range. Recaptured `gate2-gallery-choice-wide-1280x800.png`. |
| UX-PTS-REV-002 | major | no | Applied 2026-12-02. Owner hi-fi: Event / Series / This occurrence. Recaptured `hifi-s11-owner-wide-1280x800.png`. |
| UX-PTS-REV-003 | major | **yes** | Confirmed DEC-106. Keep inherited `#d8dfeb` edge. FAIL tracked; not PASS. |
| UX-PTS-REV-004 | major | no | Applied 2026-12-02. Evidence mode hid preview bar. Show range on second toolbar row. Recaptured owner choice, visitor wide, narrow S-10/S-11 working surface. Skipped row remains below 800px fold; in HTML. |
| UX-PTS-REV-005 | minor | no | Applied 2026-12-02. Empty location omits the location line. |
| UX-PTS-REV-006 | minor | no | Applied 2026-12-02. PTS-C02: unready uses quiet-text; S-08 links use action-primary. |
| UX-PTS-REV-007 | minor | no | Applied 2026-12-02. S-10 subtitle on empty/no-match/waiting. Empty-range copy in page spec. |
| UX-PTS-REV-008 | minor | no | Applied 2026-12-02. Exceptions recorded in `05-visual-design.md` §6 and `10-design-tokens.md` §7. |
| UX-PTS-REV-009 | minor | no | Applied 2026-12-02. §6 specimen dates ≠ default. No-match evidence shows ` Sam `. Q-S-03 OPEN. |
| UX-PTS-REV-010 | note | no | Applied 2026-12-02. New-event-on-S-11 moved to Scope. Duplicate Taste row removed. |
| UX-PTS-REV-011 | note | no | Applied 2026-12-02 to PTS-006–PTS-009 (DEC-108). |
| UX-PTS-REV-012 | note | no | Partial. Unready Show range is now in the gallery. Other optional specimens remain unpainted. |
| UX-PTS-REV-013 | minor | no | Applied 2026-12-02. `13-visual-validation.md` §5 rewritten to match recaptures. |
| UX-PTS-REV-014 | minor | **yes** | **CLOSED** (DEC-107). Specimen-only; recapture confirmed on focused re-review. |

## Findings

### UX-PTS-REV-001

- Severity: major. Product decision: no.
- Affected: `previews/gate2-component-gallery.html`; `gate2-gallery-choice-wide-1280x800.png`; PTS-C02; PTS-C05; I-S06.
- Evidence: Gallery paints one unchecked radio and a filled primary **Submit choice**. Spec: two returned instants; Submit choice stays quiet until one is selected. Stage 6 already noted the ready-face mismatch. Hi-fi owner HTML has two radios and a checked instant.
- Scenario: Implementer copies the gallery as the unready `choice_required` contract.
- Impact: A sendable primary with no selection, and a one-instant choice, against AC-L14 / I-S06.
- Recommendation: Two radios; quiet face until selected; recapture the gallery.
- Disposition: Applied 2026-12-02. Gallery specimen and recapture.

### UX-PTS-REV-002

- Severity: major. Product decision: no.
- Affected: S-11 owner; `previews/hifi-s10-s11.html`; `hifi-s11-owner-wide-1280x800.png`; `12-page-specifications.md`; I-S07.
- Evidence: Page spec and I-S07 name quiet Event / Series / This occurrence. Hi-fi owner card paints only **Event**.
- Scenario: Owner works `/u/:username` as on S-07 (AC-L14).
- Impact: Coding from the screenshot would drop S-08 series/occurrence entry points that PTS-008 still requires.
- Recommendation: Add Series and This occurrence where the returned body supports them, or record a justified page-level deviation.
- Disposition: Applied 2026-12-02 on owner hi-fi and gallery.

### UX-PTS-REV-003

- Severity: major. Product decision: **yes**.
- Affected: PTS-C03 fields; `primitive.color.edge` `#d8dfeb` on `#ffffff`; `13-visual-validation.md` §3.
- Evidence: Reviewer re-checked sRGB: **1.34:1**. WCAG 1.4.11 non-text ≥ 3:1 → FAIL. Other recorded text/focus pairs re-checked PASS. DEC-079 leaves the product a11y standard OPEN. Inherited from Gate 2 / running workspace.
- Scenario: Locating the `q` / From / To control boundary on a white field.
- Impact: The only measured non-text fail. Darkening the edge forks this slice from the running site; keeping it leaves 1.4.11 unmet if that standard is later chosen.
- Recommendation: Do not silently retoken. Ask the user whether this slice must meet 3:1 or keep the running-workspace edge until DEC-079.
- Disposition: Confirmed DEC-106. Keep inherited edge. FAIL tracked.

### UX-PTS-REV-004

- Severity: major. Product decision: no.
- Affected: Rendered evidence vs state matrix; owner and narrow hi-fi PNGs; S-11 range toolbar.
- Evidence: Owner `choice_required` / skipped below the 1280×800 fold with specimen chrome. Narrow 390×844 shots show rail wrap, not `q` / range / cards. Show range is in HTML but clipped in wide S-11 PNGs. Remaining-state narrow shots NOT RUN.
- Scenario: Stage 7 judgment of state coverage and window behavior from required screenshots.
- Impact: Stage 6 window-behavior PASS overstates what the PNGs show.
- Recommendation: Recapture owner scrolled to choice/skipped; recapture S-11 with Show range in frame; recapture narrow S-10/S-11 working surface. Optional: hide specimen chrome for product-frame shots.
- Disposition: Applied 2026-12-02. Evidence mode; Show range in frame; owner choice recaptured; narrow working surfaces recaptured. Skipped still below 800px fold.

### UX-PTS-REV-005

- Severity: minor. Product decision: no.
- Affected: S-11 visitor PTS-C05; visitor and gallery shots.
- Evidence: Facts line is the word `location` when the value is empty. AC-L12 / PTS-C05: empty location is shown empty.
- Scenario: Visitor reads a public Event with `location: ""`.
- Impact: The word can be mistaken for the location text.
- Recommendation: Omit the substitute word.
- Disposition: Applied 2026-12-02.

### UX-PTS-REV-006

- Severity: minor. Product decision: no.
- Affected: S-11 owner Event link; PTS-C02 `quiet-text` `#172038`; hi-fi `.quiet { color: var(--action); }`.
- Evidence: Contract says quiet = primary text. Painting and screenshot show Event in `#5b5bd6`.
- Scenario: Owner opens S-08 from Event.
- Impact: Spec vs screenshot fork.
- Recommendation: Align PTS-C02 / tokens with the approved page, or paint quiet-text.
- Disposition: Applied 2026-12-02. S-08 links use action-primary; unready primaries use quiet-text.

### UX-PTS-REV-007

- Severity: minor. Product decision: no.
- Affected: S-10 empty / no-match / waiting vs hits; S-11 empty range.
- Evidence: Hits includes the helper subtitle; other S-10 states omit it. Empty range paints “No public scheduled occurrences in this range.” Brief: empty and no-match are empty. Stage 6 notes the sentence is not a retirement line.
- Scenario: Same Search page in empty vs hits; visitor range with zero public rows.
- Impact: Hierarchy on S-10 changes by state. Empty-range copy is extra vs the wireframe.
- Recommendation: Keep the S-10 subtitle on every signed-in Search state. Record empty-range copy in the page spec.
- Disposition: Applied 2026-12-02.

### UX-PTS-REV-008

- Severity: minor. Product decision: no.
- Affected: `previews/hifi-s10-s11.html` vs `tokens/design-tokens.json`.
- Evidence: Timezone 13px vs meta 12px; card padding 18×20 vs 24; field widths and brand small/kicker unnamed.
- Scenario: Implementation maps pages to semantic/component tokens only.
- Impact: Specimen CSS can become a second baseline.
- Recommendation: Map to tokens or record justified exceptions.
- Disposition: Applied 2026-12-02. Exceptions in `05-visual-design.md` §6 and `10-design-tokens.md` §7.

### UX-PTS-REV-009

- Severity: minor. Product decision: no.
- Affected: `05-visual-design.md` §6; S-10 no-match shot.
- Evidence: §6 says first From/To left empty (Q-S-03 open) while hi-fi inputs are filled as specimen data. No-match HTML is `value=" Sam "` but the PNG looks like `Sam`.
- Scenario: Implementer treats §6 as the first-open rule; reviewer cannot see the space-query miss.
- Impact: Q-S-03 could be treated as closed.
- Recommendation: Correct §6. Make ` Sam ` visible. Do not invent the initial `from`/`to`.
- Disposition: Applied 2026-12-02. Q-S-03 remains OPEN.

### UX-PTS-REV-010

- Severity: note. Product decision: no.
- Affected: `09-visual-references.md` §2.7 Taste table.
- Evidence: New-event-on-S-11 is accepted IA (DEC-100), recorded as Taste. Non-color-cue Taste row duplicates Scope as a prohibition.
- Scenario: Later redesign reads Taste as binding scope, or drops New event on S-11 as “only Taste.”
- Recommendation: Move New-event-on-S-11 to Scope. Rephrase or drop the duplicate Taste row.
- Disposition: Applied 2026-12-02.

### UX-PTS-REV-011

- Severity: note. Product decision: no.
- Affected: Implementation plan PTS-006–PTS-009 vs DEC-100 Search in primary nav.
- Evidence: Approved plan website tasks do not name adding Search as a fourth signed-in nav item. Design correctly did not edit the plan.
- Scenario: Coding authorization against PTS-006 without a presented delta.
- Impact: Search in chrome could be missed.
- Recommendation: At Stage 8, present a plan delta. Do not edit the plan in this package.
- Disposition: Applied 2026-12-02 to PTS-006–PTS-009 (DEC-108): chrome Search, PTS-009 shared-nav exception, visual-system pointer.

### UX-PTS-REV-012

- Severity: note. Product decision: no.
- Affected: State matrix vs specimens.
- Evidence: Not independently painted: S-10 `operation_failed`; S-11 `save_rejected`; PTS-C04 username-alone; returned `date` outside range; unready Show range; focus/hover.
- Scenario: Failure and unready states during implementation.
- Recommendation: Optional later specimens. Do not treat silence as a new product rule.
- Disposition: Partial. Unready Show range added to the gallery. Other optional states unpainted.

### UX-PTS-REV-013

- Severity: minor. Product decision: no.
- Affected: `13-visual-validation.md` §5 (design-artifact validation, not runtime).
- Evidence: After recapture, §5 still stated (a) gallery filled Submit with no selection, (b) visitor specimen writes `location`, (c) preview-bar chrome still pushes owner `choice_required` below the fold. Recaptures contradict all three. §2 evidence table was already updated.
- Scenario: Stage 8 / coding treats Stage 6 limitations as current defects.
- Impact: Reintroduces closed 001 / 004 / 005 as if still open.
- Recommendation: Rewrite §5 to match recaptured evidence. Keep only still-true residuals: skipped below 800px; remaining-state narrow **NOT RUN**; field-edge FAIL (DEC-106).
- Disposition: Applied 2026-12-02 in `13-visual-validation.md` §5 and the `-zh` translation.

### UX-PTS-REV-014

- Severity: minor. Product decision: **yes**.
- Affected: S-10 no-match hi-fi (`previews/hifi-s10-s11.html` `[data-screen="nomatch"]`; `hifi-s10-nomatch-wide-1280x800.png`).
- Evidence: Evidence-mode product frame paints `q as entered: “ Sam ” (leading and trailing space kept)` and a monospace `q` field. Neither is in `12-page-specifications.md` nor `05-visual-design.md` painting rules. PTS-C03 specifies body type. Spaces are already visible in the field.
- Scenario: Implementer copies the no-match screenshot as Search UI.
- Impact: Extra on-screen copy and a typeface fork not in the PRD.
- Recommendation: Treat the caption and monospace as specimen-only (hide in evidence mode, or label in the page spec as not product), **or** add them to the page spec if the product should show that sentence.
- Disposition: **CLOSED**. Confirmed DEC-107. Focused re-review 2026-12-02: evidence-mode product frame has no caption, body-type `q`, empty list. Spaces remain in the field value.

## Material re-review (2026-12-02)

Independent re-review of applied UX-PTS-REV-001–010. Overall **PASS with findings**. Visual quality **REVIEWED** from recaptured evidence-mode shots plus package waiting / visitor-narrow. Runtime `apps/website` shots remain **NOT RUN**.

| Original ID | Re-review |
|---|---|
| UX-PTS-REV-001 | CLOSED |
| UX-PTS-REV-002 | CLOSED |
| UX-PTS-REV-003 | CLOSED (DEC-106; not reopened) |
| UX-PTS-REV-004 | CLOSED. Residual: owner skipped below 800px fold; remaining-state narrow **NOT RUN**. |
| UX-PTS-REV-005 | CLOSED. Residual: Gate 1 `direction-w.html` still contains `<p class="facts">location</p>` (hi-fi is the applied painting). |
| UX-PTS-REV-006 | CLOSED |
| UX-PTS-REV-007 | CLOSED |
| UX-PTS-REV-008 | CLOSED |
| UX-PTS-REV-009 | CLOSED. Q-S-03 remains OPEN. |
| UX-PTS-REV-010 | CLOSED |

New IDs from first re-review: UX-PTS-REV-013 (applied), UX-PTS-REV-014 (then DEC-107). Focused 014 close-out 2026-12-02: **CLOSED**, no UX-PTS-REV-015. UX-PTS-REV-011–012 not in these close-outs.

## Visual quality

REVIEWED from original Stage 7 shots and the 2026-12-02 recaptures. Brief-fit (DEC-101 adjectives and anti-goals) holds. Hierarchy is the signed workspace. Unready vs ready choice, S-08 links, Show range, empty location, S-10 subtitle, and narrow working surfaces are in frame. `apps/website` runtime screenshots remain NOT RUN.

## Contrast

Reviewer re-checked Stage 6 §3. Text and focus PASS. Field edge **1.34:1 FAIL** confirmed (UX-PTS-REV-003). DEC-079 remains OPEN.

## Scope vs Taste

Listed separately. Issues are UX-PTS-REV-010 only.

## What was not reviewed

- Runtime `apps/website` `/search` and `/u/:username`
- Remaining-state narrow captures
- Live keyboard, hover, and `prefers-reduced-motion`
- Semantic alignment of `-zh.md` translations
- `07-design-system.md` as of this review (created at Stage 9; not in this review)
- Direction N as authority
- First-delivery S-01–S-09 painting

Coding remains **NOT AUTHORIZED**. Stage 8 is APPROVED (DEC-108). UX-PTS-REV-011 is applied to the plan. Stage 9 handoff is `15-handoff.md`.
