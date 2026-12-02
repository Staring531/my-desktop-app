# Visual Brief and Direction Proposals: Search and Username Calendar

- Stage: 2 — Visual Brief and Visual Direction (User Approval Gate 1)
- Date: 2026-12-02
- Status: Visual brief in §2 confirmed (DEC-101). **Direction W — Signed workspace** (`previews/direction-w.html`) is the Gate 1 visual authority (DEC-102). Direction N is historical / not selected. Sample hues on the approved page are now the extraction source for Stage 3. This file does not authorize application code.
- Structural baseline: accepted 2026-12-02 (DEC-100) in `01-information-architecture.md`, `02-user-flows.md`, and `03-screen-inventory.md`.
- Product authority: `docs/product/06-prd-personal-time.md` next-website-delivery wording (DEC-095), DEC-096, DEC-097. Technical Design APPROVED (DEC-098). Implementation plan APPROVED (DEC-099).
- This file does not replace `docs/ui-ux/personal-time/09-visual-references.md`. Agenda remains historical for Web presentation. The running website follows `docs/ui-ux/personal-time/05-visual-design.md` as a working draft, not as this slice's Gate 1 page set until a direction is approved.
- Openable previews: `previews/index.html`, `previews/direction-w.html`, `previews/direction-n.html`.
- English is canonical. Translation: `09-visual-references-zh.md`.
- No independent UI/UX review is run at this gate.

## 1. What this gate decides

The user approved **Direction W**. That page set is visual authority for S-10 and S-11. Q-S-01 is closed: these pages continue the running workspace. Final token values wait for Stage 3 / Gate 2.

Direction N existed only because workflow 3.0.0 requires at least two Gate 1 directions that differ in posture, density, and expressiveness. It was never the recommendation. The user did not select it because it does not match the running website.

## 2. Visual brief (CONFIRMED 2026-12-02, DEC-101)

The user had not named a visual preference. The designer proposal below was confirmed.

### 2.1 Audience and context

A logged-in person uses the Personal Time website to find another verified person by whole username or nickname, then open that username address. They may also open their own username address and work that Calendar. They already use Calendar, New event, and Account in the same browser session. They are not browsing a public directory, a social network, or a marketing site.

### 2.2 Personality adjectives

1. **Organized** — search and the username Calendar sit in the same workspace as the rest of the signed-in product.
2. **Capable** — the owner can work the Calendar on the username address; the visitor can read public scheduled occurrences without extra chrome.
3. **Calm** — one search field, a short result list, and a date-range Calendar. No promotional energy.
4. **Direct** — empty and no-match are empty. Owner and visitor differences are in what the page can do, not in a second product look.
5. **Focused** — Calendar and Event details stay the visual center on S-11. Search is a short find-a-person task, not a feed.

### 2.3 Anti-goals (must not feel like)

- A plain document or a generic form page.
- A people-directory, staff picker, CRM, or social-network profile.
- A marketing landing, hero search, or “discover people” campaign.
- A second product that does not match the signed-in Calendar, New event, and Account chrome.
- Linear, Notion, or any other named product's brand, logo, wordmark, or brand color.
- A command palette, month grid as the Calendar, or a theme switch.
- Email, sharing-link chrome, team directories, or desktop-shell search.

### 2.4 Density and shell posture

- **Density:** S-10 is low: one field and a short list of people. S-11 matches the running Calendar: a range toolbar and occurrence rows or cards dense enough to scan a date range, not a magazine layout.
- **Shell:** Signed-in workspace chrome. Primary nav is Calendar, Search, New event, and Account (DEC-100). S-11 is not a persistent nav item. Unsigned S-10 and S-11 use the existing logged-out result, not a new unsigned frame.
- **Platform:** The existing Next.js website in a browser. No approved mobile product layout. The running site already stacks navigation below 820px; that is observed evidence, not a token. This brief does not add breakpoints or a dark theme.
- **Viewports later page sets must cover:** one narrow and one wide browser width, as Stage 6 will require.

### 2.5 Brand and open product questions

- Document title is already `Personal Time` in `layout.tsx`. This slice does not invent a new product name (Q-03 stays closed for this work).
- Q-S-03 (initial S-11 `from`/`to`) stays open. Page sets show an explicit range control; they do not choose the first dates.
- DEC-023 stays open. A username that cannot be one path segment is `not_found`.
- No webfont is loaded today. Directions may keep a system sans or propose a face; exact tokens wait for Stage 3 after Gate 1.

### 2.6 Scope constraints (binding)

| Constraint | Source |
|---|---|
| Only S-10 and S-11 are new surfaces | DEC-100; Technical Design website routes |
| S-01–S-09 stay; `/calendar` still calls `GET /api/calendar` | First-delivery IA; TD-PT-S2 |
| Login required; logged-out shows existing logged-out result | BR-L1, BR-L3 |
| One search field; do not trim `q`; username match wins else nickname | BR-L1, DEC-096 |
| Results show username and nickname, never email | BR-L1, DEC-015 |
| Empty and no-match are empty lists; no retirement sentence | BR-L1, BR-L2 |
| Visitor: public scheduled only; timezone labeled; no writes or choice | BR-L3, BR-L9, AC-L15 |
| Owner on S-11: public and private; writes as on the existing Calendar | BR-L9, AC-L14 |
| S-11 does not call `GET /api/calendar` and does not reuse `CalendarForm` unchanged | Technical Design §6 |
| No sharing, teams, desktop search, dark mode, or theme switch | PRD later deliveries; DEC-079 has no theme surface |
| Public, private, skipped, choice required, and shared failures stay understandable without color alone | PRD; first-delivery constraint |
| New event in chrome while on S-11 still opens the session owner’s create page | DEC-100; accepted IA |

### 2.7 Taste constraints (recorded preferences; supersedable by a later approved page set)

| Preference | Notes |
|---|---|
| Search is a fourth primary-nav item; S-11 is not in that nav | Accepted structure (DEC-100). Presence of the destination is in-scope; placement and icon treatment are Taste. |
| S-10 and S-11 should feel like the same signed-in product as the running workspace, not a forked visual system | Proposed answer to Q-S-01 for this brief. Gate 1 still compares at least two directions. |
| Light surfaces only | Taste aligned with the running site and the PRD (no theme switch). |

### 2.8 Running site (evidence, not Gate 1 authority)

The signed-in website today uses a deep-indigo rail, a light canvas, violet actions, system sans, occurrence cards, and a split auth shell (`docs/ui-ux/personal-time/05-visual-design.md`, `apps/website/app/globals.css`). That presentation superseded Agenda for Web and is still a working draft. It is the product the person already uses. It is not this slice's approved Gate 1 page set and not a token baseline.

## 3. Gate 1 page-set roles

| Gate 1 role | This slice |
|---|---|
| Primary working screen | S-11 visitor (read-only public Calendar) and S-11 owner as a state of the same surface |
| Entry or form screen | S-10 Search |
| State-heavy screen | Empty search, no-match, waiting, `logged_out`, `not_found`, visitor empty range |
| Navigation shell | Signed-in chrome with Search |

S-08 is inherited from first-delivery. Directions do not redesign Register or Login.

Each preview file includes those surfaces as switchable states. Fields are only those the approved APIs return: search `username` and `nickname`; visitor occurrence title, time, location, description, username, nickname, `timezone`; owner also `skipped`, `choice_required`, and `instants`. No email.

## 4. Direction W — Signed workspace (APPROVED Gate 1, DEC-102)

Contemporary and expressive. Continues the running signed-in website: deep-indigo rail, light canvas, violet action, occurrence cards.

Openable page set: `previews/direction-w.html`.

| Topic | Direction |
|---|---|
| Posture | Left workspace rail on a wide window; content on a bright canvas. Search is a fourth rail item. |
| Density | S-10 is a short task on a wide field. S-11 uses day groups and elevated occurrence cards, matching the running Calendar. |
| Hierarchy | Brand and nav on the rail. Page title and subtitle, then the working surface. Result text in place. |
| Surfaces | Layered white cards on a blue-gray canvas. Soft shadow. 18px card corners. |
| Color strategy | Indigo rail, violet action, words for public/private/scheduled/skipped/`choice_required`. Color never the only signal. |
| Typography | System sans. Large page title, strong occurrence titles, meta for times and username. |
| Iconography | Simple stroke icons on the rail (calendar, search, new, account). State stays words. |
| Motion | Almost none. Waiting is in-place status. |
| Fit | Same product as Calendar / New event / Account. Strong for Q-S-01 “do not fork.” |

**Reference:** The running Personal Time website (`apps/website`, `docs/ui-ux/personal-time/05-visual-design.md`). Observable characteristics: indigo rail, violet action, occurrence cards, split logged-out result. This product's own signed-in UI is the source. Linear, Notion, and other named brands are excluded (name, logo, wordmark, brand color, and their objects).

## 5. Direction N — Compact register (not selected)

Required contrasting option under workflow 3.0.0 (at least two directions that differ in posture). **Not selected.** It does not match the running website. It is not visual authority.

Differs from W in **posture** (top bar, not a left rail), **density** (hairline rows, no cards), and **expressiveness** (ink on stone, no violet workspace identity). Still not a plain document: a dense personal register with a persistent signed-in bar.

Openable page set: `previews/direction-n.html`.

| Topic | Direction |
|---|---|
| Posture | Compact top bar with Calendar, Search, New event, Account as text. Content is one narrow column. |
| Density | High. Search results are single-line people rows. Occurrences are stacked time/title rows under a civil date, not cards. |
| Hierarchy | Bar, then a modest page title, then rows. Timezone is a line under the title on S-11. |
| Surfaces | Stone field, no elevation, hairline rules. Fields are underscored, not large filled boxes. |
| Color strategy | Dark ink action. Almost no accent hue. State and visibility are words. |
| Typography | System sans, smaller titles, tabular times. |
| Iconography | None required in the bar. Words only. |
| Motion | None. |
| Fit | Strong for scanning many results. Weaker match to the running spacious Calendar. |

**Reference:** None required. No default reference family. Observable intent is a compact personal register, not a named product. Linear, Notion, and the running site's indigo/violet identity are excluded as this direction's brand. Destinations remain Personal Time's.

## 6. Shared constraints

- Accepted structure: S-10, S-11, Search in chrome, New event still the session owner's create page.
- Empty and no-match search are empty lists. `logged_out` and `not_found` show no Calendar and no Event.
- Visitor S-11 has no create/edit/delete/choice. Times labeled with response `timezone`. Empty location is shown empty.
- Owner S-11 may show choice and links to existing Event work.
- Q-S-03 stays open: previews use an explicit sample range, not a chosen first-open rule.
- No application code. No token extraction until one page set is approved.

## 7. Openable preview index

| File | Content | Gate 1 |
|---|---|---|
| `previews/index.html` | Links both directions | Index |
| `previews/direction-w.html` | Direction W — Signed workspace — page set | **Selected / authority (DEC-102)** |
| `previews/direction-n.html` | Direction N — Compact register — page set | Not selected (required contrast only) |

## 8. Gate 1 decision record

| Item | Outcome |
|---|---|
| Visual brief §2 | Confirmed 2026-12-02 (DEC-101) |
| Direction W page set | Approved 2026-12-02 (DEC-102) |
| Direction N | Not selected |
| Q-S-01 | Closed: continue the running workspace |
| Coding | NOT AUTHORIZED |
