# Visual Brief and Direction Proposals: Personal Time Desktop

- Stage: 2 — Visual Brief and Visual Direction (User Approval Gate 1)
- Date: 2026-11-26
- Status: **APPROVED** by the user on 2026-11-26 (DEC-089). Visual brief in §2 accepted. **Direction B — Soft Signal** (`previews/direction-b-ds01.html`) is the Gate 1 visual authority for shell-new surfaces. Direction A — Quiet Blank remains historical / not selected. Gate 2 Soft Signal tokens APPROVED (DEC-090). Stage 7 review: `08-design-review.md`. Coding remains NOT AUTHORIZED.
- Structural baseline: APPROVED 2026-11-26 (DEC-088) in `01-information-architecture.md`, `02-user-flows.md`, and `03-screen-inventory.md`.
- Page-reuse deviation: ACCEPTED (DEC-087) — `00-deviation-page-reuse.md`. Gate 1 for this package is **DS-01-focused**. Entry/form screens and navigation shell for product pages are **inherited** from `docs/ui-ux/personal-time/` and are not rebuilt here.
- Product authority: section 2A / DEC-083 / DEC-084; Technical Design including TD-PT-4 (DEC-085); Implementation plan (DEC-086).
- English is canonical. Translation: `09-visual-references-zh.md`.
- Openable previews: `previews/index.html`, `previews/direction-a-ds01.html` (not selected), `previews/direction-b-ds01.html` (**selected**).
- Stage 3 / Gate 2 (APPROVED DEC-090): `10-design-tokens.md`, `tokens/design-tokens.json`, `11-component-specifications.md`.

## 1. What this gate decided

The user confirmed the visual brief and approved **one** direction’s openable DS-01 page set. That set is the visual authority for shell-new surfaces in this package. Final token values wait for Stage 3 / Gate 2.

Under DEC-087, this Gate 1 page set does **not** redesign S-01–S-09 and does **not** reproduce a full website-style primary / entry / navigation quartet. Those surfaces remain website authority.

## 2. Visual brief (ACCEPTED 2026-11-26, DEC-089)

### 2.1 Audience and context

A person opens the Personal Time Electron desktop window when the **first load** of the resolved website origin is denied or fails. They see a shell-only failure surface (DS-01). They are not browsing marketing content, inventing a second product, or working inside Calendar/Event pages—the website never opened.

### 2.2 Personality adjectives (DS-01)

1. **Quiet** — no promotional energy; the window stays calm.
2. **Direct** — one clear statement of fact: the website could not be opened.
3. **Honest** — shell failure, not dressed up as a website form `result` or offline product mode.
4. **Spare** — minimal chrome; nothing that looks like app navigation or a second IA.
5. **Steady** — native desktop blank-window failure tone, not a splash or onboarding pitch.

### 2.3 Anti-goals (must not feel like)

- A marketing splash, hero landing, or “welcome to the app” launch screen.
- A second product information architecture (rails, destinations, account chrome unique to desktop).
- A team / busy-free / multi-member app surface (retired product).
- Invented Calendar or Event content, sample rows, or fake schedules.
- An API `result` string invented by the shell (for example `login_rejected`, `operation_failed`) for first-load failure.
- A redesign or fork of website pages S-01–S-09.

### 2.4 Density and shell posture

- **Density:** Very low. One primary message; optional short supporting line only if it restates TD meaning without inventing recovery UX.
- **Posture:** Minimal native / blank-window failure inside the Electron product window. Not a website chrome redesign. No desktop-only nav rail or destination list.
- **Platform:** Electron desktop window. No new destinations beyond DS-01. DS-02 and DS-03 remain behavior-only (no marketing denial screen).

### 2.5 Brand and open product questions

- Q-03 (product title) remains **open**. Previews use surface wording consistent with TD (“the website could not be opened”) and do **not** invent a product brand name.
- Q-02 (mail message layout), Q-04 (initial calendar `from`/`to`), and DEC-038 (session length) remain **open**. This brief invents nothing for them.
- Website visual authority for loaded pages remains `docs/ui-ux/personal-time/05-visual-design.md` and that package’s tokens—**reference only** for pages; not permission to copy brand objects into DS-01 or to redesign those pages here.

### 2.6 Scope constraints (binding)

| Constraint | Source |
|---|---|
| Only DS-01 is a new user-visible shell surface to design in this package | DEC-087; Stage 1 inventory |
| DS-02 / DS-03 are behavior-only; no dedicated marketing or denial destination | TD-PT-4; Stage 1 |
| S-01–S-09 are inherited; do not redesign | DEC-083; DEC-087; TD-PT-4 |
| First-load failure shows that the website could not be opened; not an API `result`; no business rows written | TD application design §4; error handling; PTD-005 |
| One Electron product window; no second product window; no team path | TD-PT-4 |
| No search, sharing, teams, other-Calendar destinations | DEC-083 / section 2A |
| Q-02, Q-03, Q-04, DEC-038 stay open | PRD open questions |

### 2.7 Taste constraints (recorded preferences; supersedable by a later approved page set)

| Preference | Notes |
|---|---|
| Prefer spare blank-window failure over decorative illustration or splash imagery | Taste |
| Prefer one shared failure presentation for denied first load and failed first load (TD does not require separate visuals) | Taste aligned with TD sameness of sentence |
| Prefer light surfaces for DS-01 proposals in this Gate 1 set (no dark-mode product preference invented) | Taste; PRD has no theme switch |
| Prefer no card stacks, stats, or secondary marketing blocks on DS-01. Soft Signal’s single bordered message panel (PTD-C02) is the approved Gate 1 posture and supersedes a literal “no bordered panel” reading of earlier “no cards” language. | Taste |
| **Selected:** Soft Signal (Direction B) over Quiet Blank (Direction A) | Taste; user approved 2026-11-26 (DEC-089) |

## 3. Gate 1 page-set note (deviation)

| Role in full workflow Gate 1 | This package (DEC-087) |
|---|---|
| Primary working screen | **DS-01** first-load shell failure — Soft Signal approved |
| Entry / form screen | **Inherited** from website package (S-01–S-06 etc.); not rebuilt |
| State-heavy screen | Kept within **shell failure states only**. TD uses one sentence for denied or failed first load; Soft Signal shows that single failure presentation. Ready/success is “website loaded” (outside DS-01). |
| Navigation shell | **Inherited** from website package when pages load; shell adds no desktop-only destinations |

## 4. Direction A — Quiet Blank (not selected)

Historical proposal. Not the Gate 1 authority.

Contemporary? No — intentionally restrained. Differs from B in posture and expressiveness.

| Topic | Direction |
|---|---|
| Posture | Near-native blank window. Centered short sentence; almost no framing. |
| Density | Extremest spare: message and optional one quiet supporting line. |
| Hierarchy | Body-scale primary text; no display hero type. |
| Surfaces | Flat light field filling the window; no panel, no shadow. |
| Color strategy | Neutral text on light ground. Sample hues in HTML only. |
| Typography | System UI sans; one size role for the sentence. |
| Iconography | None required. |
| Motion | None. |
| Fit | Matches “minimal native failure” and anti-splash goals. |

**Reference:** None required. No default reference family. No foreign brand adopted.

## 5. Direction B — Soft Signal (APPROVED Gate 1 authority)

Approved openable page: `previews/direction-b-ds01.html` (DEC-089, 2026-11-26).

Differs from A in **posture** (soft focal surface vs blank field), **density** (slightly more spatial structure), and **expressiveness** (stronger type hierarchy and atmospheric wash)—not merely a hue swap.

| Topic | Direction |
|---|---|
| Posture | Contemporary desktop interruption: a quiet focal band or soft panel holds the failure statement with clearer visual weight. Still not a marketing splash or nav shell. |
| Density | Low, but with deliberate vertical rhythm and a restrained supporting line. |
| Hierarchy | Larger primary line, quieter secondary line; clear focal point in the window. |
| Surfaces | Soft atmospheric canvas with one light elevated or bordered message region—not a card stack, not website workspace chrome. |
| Color strategy | Cool-neutral atmosphere + stronger text contrast. Avoid copying website violet/indigo workspace identity as a second brand system for the shell. Stage 3 extracts from this page only. |
| Typography | System UI sans with two roles (statement / support). Exact tokens in Stage 3. |
| Iconography | Optional simple non-brand geometric mark (not a calendar grid of fake events). Approved page uses a minimal line mark as accent. |
| Motion | None (reduced-motion friendly by omission). |
| Fit | Still honest shell failure; more expressive hierarchy than Quiet Blank. |

**Reference:** None required. Observable intent is contemporary soft interruption UI in desktop shells generally—not a named product. No name, logo, wordmark, or brand color from another product is adopted. Website indigo/violet workspace colors from `docs/ui-ux/personal-time/05-visual-design.md` are **excluded** as shell identity (pages stay website authority when loaded).

## 6. Shared constraints

- Wording stays consistent with TD: the website could not be opened.
- No invented product title (Q-03 open).
- No Calendar/Event rows, offline mode, or API `result` names for this surface.
- Stage 3 proposes a token baseline extracted from Soft Signal; it is not approved until Gate 2.
- Coding remains NOT AUTHORIZED.

## 7. Openable preview index

| File | Content | Gate 1 |
|---|---|---|
| `previews/index.html` | Links both directions; records Gate 1 selection | Index |
| `previews/direction-a-ds01.html` | Direction A — Quiet Blank — DS-01 | Not selected |
| `previews/direction-b-ds01.html` | Direction B — Soft Signal — DS-01 | **Selected / authority** |

## 8. Gate 1 decision record

| Item | Outcome |
|---|---|
| Visual brief §2 | Accepted 2026-11-26 (DEC-089) |
| Direction | **B — Soft Signal** |
| Direction A | Not selected (historical) |
| Tokens | Not approved at Gate 1; Stage 3 / Gate 2 |
| Coding | NOT AUTHORIZED |
