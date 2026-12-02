# Visual Validation: Search and Username Calendar

- Stage: 6 — Design-System and Visual Validation
- Date: 2026-12-02
- Status: **Stage 6 record complete for this slice.** Design-artifact checks, browser-rendered evidence, measured contrast, and brief-fit are recorded below. This is **not** independent review (Stage 7), **not** a comparison of `apps/website` to the page set, and **not** coding authorization.
- Package scope: S-10 `/search` and S-11 `/u/:username` (owner and visitor). S-01–S-09 are inherited and are **not** re-validated here.
- Authority: Gate 1 Direction W (DEC-102); Gate 2 tokens / state matrix / PTS-C01–PTS-C06 (DEC-103); Stage 4 (DEC-104); Stage 5 (DEC-105).
- English is canonical. Translation: `13-visual-validation-zh.md`.
- Screenshots: `previews/screenshots/`.

## 1. Design-artifact checks

| Check | Result | Evidence | Status |
|---|---|---|---|
| Token file | Signed-workspace baseline approved; aliases resolve; Direction N unused | `tokens/design-tokens.json` `meta.status` APPROVED, `visualDirection` `signed-workspace`, `tokenBaselineApproved` true, `gate1` DEC-102, `gate2` DEC-103 | PASS |
| Gate 1 page vs hi-fi | Same rail, canvas, violet action, white cards, Search current on S-10, person row username + nickname. Hi-fi uses approved JSON values (rail 256px, not Gate 1 sample 248px) | `previews/direction-w.html` vs `previews/hifi-s10-s11.html`; shots `gate1-w-s10-wide-1280x800.png` and `hifi-s10-wide-1280x800.png` | PASS |
| Components | PTS-C01–PTS-C06 only; `CalendarForm` not present in specimens | `11-component-specifications.md`; grep of `previews/*.html` has no `CalendarForm` | PASS |
| Wireframe / page / interaction | S-10 / S-11 structure matches Stage 4; I-S01–I-S08 add no business rule; Q-S-03 still open | `04-wireframes.md`, `12-page-specifications.md`, `05-visual-design.md`, `06-interaction-specifications.md` | PASS |
| State matrix | Empty, waiting, visitor, empty range, owner (Event + private), `not_found`, `logged_out` painted. `choice_required` wash captured on the Gate 2 gallery. Danger unused. Success is the `ok` body | `10-design-tokens.md` §6; screenshots below | PASS |
| Traceability | F-S01–F-S05 / S-10 / S-11 / I-S01–I-S08 / PTS-C01–C06 / AC-L01, L02, L03, L12, L14, L15 | Stage 0–5 docs | PASS |
| Arbitrary values | Product painting uses approved semantic values. Preview-bar `#0e1324` / `#9ca8c5` is specimen chrome only | `hifi-s10-s11.html` `:root` maps to DEC-103 JSON | PASS with documented specimen exception |
| Direction N | Not a token or painting source | `09-visual-references.md`; `previews/direction-n.html` historical | PASS |
| Window behavior | Below 820px the rail wraps to a top row; fields stay one column | CDP 390×844 shots of S-10 and S-11 visitor | PASS |
| `CalendarForm` / `GET /api/calendar` | Specimens do not include that form or that call | Technical Design §6; page specs; HTML | PASS |

## 2. Rendered evidence

Renderer: Chromium via Cursor browser tooling against a local static server of `previews/` (HTTP, `python3 -m http.server`). Not `apps/website`. No new screenshot package was installed in the repository.

Device metrics: `Emulation.setDeviceMetricsOverride`, DPR 1. Named files are copies of those captures.

| File | Subject | Viewport metadata | Notes |
|---|---|---|---|
| `previews/screenshots/hifi-s10-wide-1280x800.png` | Stage 5 hi-fi S-10 hits | 1280×800, DPR 1, evidence mode | Search current; `q` = Sam; river / Sam; no email |
| `previews/screenshots/hifi-s10-narrow-390x844.png` | Stage 5 hi-fi S-10 hits | 390×844, DPR 1, mobile metrics, evidence mode | Rail wraps; `q` visible; helper subtitle complete |
| `previews/screenshots/hifi-s10-empty-wide-1280x800.png` | S-10 empty | 1280×800, evidence mode | Subtitle kept; empty list; no retirement sentence |
| `previews/screenshots/hifi-s10-nomatch-wide-1280x800.png` | S-10 no-match | 1280×800, evidence mode | Empty list; body-type `q` keeps spaces; caption hidden (DEC-107) |
| `previews/screenshots/hifi-s10-waiting-wide-1280x800.png` | S-10 waiting | 1280×800, evidence mode | Subtitle kept; button still says Search; PTS-C06 `waiting` |
| `previews/screenshots/hifi-s11-visitor-wide-1280x800.png` | S-11 visitor | 1280×800, evidence mode | Show range in frame; timezone Asia/Tokyo; no location word; no Event |
| `previews/screenshots/hifi-s11-visitor-narrow-390x844.png` | S-11 visitor | 390×844, evidence mode | Rail wraps; title `river`; From/To visible |
| `previews/screenshots/hifi-s11-visitor-narrow-work-390x844.png` | S-11 visitor working surface | 390×844, scrolled | Show range in frame; timezone peeking |
| `previews/screenshots/hifi-s11-empty-range-wide-1280x800.png` | S-11 empty range | 1280×800, evidence mode | Show range; range-empty sentence; no cards |
| `previews/screenshots/hifi-s11-owner-wide-1280x800.png` | S-11 owner | 1280×800, evidence mode | Studio; Event / Series / This occurrence; Show range |
| `previews/screenshots/hifi-s11-owner-choice-wide-1280x800.png` | S-11 owner `choice_required` | 1280×800, scrolled | Two instants; selected radio; filled Submit choice; S-08 links |
| `previews/screenshots/hifi-s11-not-found-wide-1280x800.png` | S-11 `not_found` | 1280×800, evidence mode | Title `gone-user`; `not_found`; Search not current |
| `previews/screenshots/hifi-logged-out-wide-1280x800.png` | Existing logged-out result | 1280×800, evidence mode | `Log in` / `logged_out`; no rail |
| `previews/screenshots/gate1-w-s10-wide-1280x800.png` | Gate 1 Direction W S-10 | 1280×800 | Same posture as hi-fi; sample hues, not tokens |
| `previews/screenshots/gate2-gallery-wide-1280x800.png` | Gate 2 PTS-C gallery (top) | 1280×800 | Search field + primary + person row |
| `previews/screenshots/gate2-gallery-choice-wide-1280x800.png` | Gate 2 unready choice + S-08 links | 1280×800, scrolled | Two unchecked radios; quiet Submit choice; Event / Series / This occurrence |

Evidence mode (`?evidence=1`) hides the specimen preview bar. Narrow remaining states (empty, no-match, waiting, empty range, owner, `not_found`, `logged_out`) and Gate 1 / gallery at 390×844: **NOT RUN**. Owner skipped row is in HTML; not in an 800px frame.

`apps/website` runtime screenshot of `/search` and `/u/:username`: **NOT RUN** (requires coding authorization). Field-edge FAIL remains tracked (DEC-106).

`apps/website` runtime screenshot of `/search` and `/u/:username`: **NOT RUN** (requires coding authorization).

## 3. Contrast measurements

Method: sRGB relative luminance, WCAG 2.x contrast formula, from approved primitive values. These are measured design values for the approved pairs; they are not a certified third-party audit.

| Pair | Foreground | Background | Ratio | Criterion used | Result |
|---|---|---|---|---|---|
| Primary on canvas | `#172038` | `#f4f6fb` | **14.94:1** | WCAG AA normal text ≥ 4.5:1 | PASS |
| Primary on surface | `#172038` | `#ffffff` | **16.15:1** | AA normal ≥ 4.5:1 | PASS |
| Meta on surface | `#65708a` | `#ffffff` | **4.96:1** | AA normal ≥ 4.5:1 | PASS |
| Meta on canvas | `#65708a` | `#f4f6fb` | **4.58:1** | AA normal ≥ 4.5:1 | PASS |
| On-action on action | `#ffffff` | `#5b5bd6` | **5.37:1** | AA normal ≥ 4.5:1 | PASS |
| Rail text on rail | `#ffffff` | `#151c34` | **16.83:1** | AA normal ≥ 4.5:1 | PASS |
| Rail muted on rail | `#9ca8c5` | `#151c34` | **7.07:1** | AA normal ≥ 4.5:1 | PASS |
| Rail text on sidebar-active | `#ffffff` | `#293250` | **12.60:1** | AA normal ≥ 4.5:1 | PASS |
| Warning on wash | `#8f6300` | `#fff6dd` | **4.93:1** | AA normal ≥ 4.5:1 | PASS |
| Primary on warning-wash | `#172038` | `#fff6dd` | **14.98:1** | AA normal ≥ 4.5:1 | PASS |
| Action (Event link) on surface | `#5b5bd6` | `#ffffff` | **5.37:1** | AA normal ≥ 4.5:1 | PASS |
| Focus indicator on canvas | `#5b5bd6` | `#f4f6fb` | **4.96:1** | Non-text UI ≥ 3:1 | PASS |
| Focus indicator on surface | `#5b5bd6` | `#ffffff` | **5.37:1** | Non-text UI ≥ 3:1 | PASS |
| Field edge on surface | `#d8dfeb` | `#ffffff` | **1.34:1** | Non-text UI component ≥ 3:1 (1.4.11) | **FAIL** |

DEC-079 leaves the product accessibility standard open. Ratios above are recorded against common WCAG AA reference thresholds for design validation only.

The field-edge FAIL is the Gate 2 / running-workspace value (`primitive.color.edge` / `globals.css` field border). DEC-106 keeps that value until DEC-079. Do not record it as PASS.

Hairline `#e5e9f2` on canvas is decorative, not a control boundary.

## 4. Brief-fit check (from screenshots)

Checked against `09-visual-references.md` §2 (DEC-101) using the S-10 and S-11 hi-fi shots above.

| Brief item | Result | Note |
|---|---|---|
| Organized | PASS | Same indigo rail and Search as a fourth primary-nav item |
| Capable | PASS | Owner has Event; visitor is read-only public scheduled |
| Calm | PASS | One `q` field, a short list, a date-range Calendar; no hero |
| Direct | PASS | Empty and no-match are empty; owner/visitor differ in controls, not in a second look |
| Focused | PASS | Search is find-a-person; S-11 centers the Calendar |
| Anti-goal: plain document / generic form | PASS | Workspace shell, not a bare form |
| Anti-goal: people-directory / CRM / social profile | PASS | Username + nickname only; no feed |
| Anti-goal: marketing / hero search | PASS | No campaign chrome |
| Anti-goal: second product that does not match Calendar | PASS | Matches Direction W / running workspace |
| Anti-goal: Linear, Notion, or other named brand | PASS | No foreign wordmark or brand color |
| Anti-goal: command palette / month grid / theme switch | PASS | Absent |
| Anti-goal: email, sharing-link, team directory, desktop search | PASS | No email in results; Direction N unused |

## 5. Limitations

- Preview-bar links and “not application code” copy are design-tooling chrome, not product UI. Product-frame shots use `?evidence=1`, which hides the bar. Owner `choice_required` is in `hifi-s11-owner-choice-wide-1280x800.png`. Owner **skipped** remains in HTML only, below the 800px fold. Remaining-state narrow shots (empty, no-match, waiting, empty range, owner, `not_found`, `logged_out`) and Gate 1 / gallery at 390×844: **NOT RUN**.
- Specimen CSS `.workspace { display: grid }` overrode `[hidden]` until Stage 6 added `.workspace[hidden], .unsigned[hidden] { display: none !important; }`. That fix is specimen-only.
- Hi-fi JS removes `aria-current` on Search for S-11 states. Visual current-item keys off `aria-current="page"`.
- Gate 2 gallery unready **Submit choice** is the quiet face (two unchecked radios). Owner-choice hi-fi uses the filled primary because one instant is selected. Empty location omits the location line. Empty-range copy “No public scheduled occurrences in this range.” is range-empty, not a retirement sentence.
- Q-S-03 (initial From/To) stays open. Specimens show explicit dates; they do not choose the product default.
- Field-edge `#d8dfeb` on `#ffffff` remains **1.34:1 FAIL** vs non-text 3:1 (DEC-106). Do not record it as PASS.
- Independent UI/UX design review: **run** — see `08-design-review.md`. Material re-review 2026-12-02: UX-PTS-REV-001–010 closed; UX-PTS-REV-013 applied here; UX-PTS-REV-014 confirmed DEC-107 (specimen-only; recaptured).

## 6. Disposition

Stage 6 design validation for the search-slice package is complete: rendered evidence exists for S-10, S-11 owner/visitor, empty, waiting, `not_found`, `logged_out`, Gate 1 W, and the Gate 2 gallery. Contrast is measured. Brief-fit on the captured screens is PASS. The field-edge 1.34:1 finding is recorded and inherited.

Coding remains **NOT AUTHORIZED**. Stage 8 is APPROVED (DEC-108). The Search-nav plan delta is applied. Stage 9 handoff is `15-handoff.md`. Implementation waits for separate explicit coding authorization.
