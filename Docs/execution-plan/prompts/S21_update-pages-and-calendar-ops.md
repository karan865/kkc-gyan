# S21 — Evergreen update pages (notification, admit card, answer key, result) + update workflow

> For Antigravity. Read `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md` first.
> **Phase 3 · Depends on: S18 · Size: M (+ ongoing updates)**

## Why

Update keywords are the biggest volume in the export (≈ 15 lakh/mo for current exams):

| Keyword | Searches/mo | KD |
|---|---:|---:|
| "ss cgl admit card" | 165,000 | 23 |
| "ssc cgl notification 2026" | 135,000 | 28 |
| "ssc cgl city intimation 2026" | 8,100 | 11 |
| "jpsc admit card" | 8,100 | 29 |

The official site and big news portals own them, and they need **same-day** updates. Start only now that the domain has some authority. Use **one evergreen URL per update type per exam** that collects authority across cycles (plan §3, "Why not D now").

## 👤 Owner inputs needed

- A commitment to tell Antigravity (or update the data file) on the day of each official event, with the official link.
- Without that, these pages go stale and hurt trust. The owner must confirm in chat before you start.

## Read before coding

- Keyword plans, update tables:
  - `SSC/SSC_PAGE_PLAN.md` §3d (+ §4 SSC-wide updates);
  - `JPSC/JPSC_PAGE_PLAN.md` §3c;
  - the CSV files `03_*_exam-updates.csv`.
- `src/data/exams/*` (`cycle` + `updates`), `src/data/calendars/*` (S18), `src/site/content/*`

## Pages

| URL | Main keyword (examples) | Data |
|---|---|---|
| `/<exam>/notification/` | ssc cgl notification 2026, ssc cgl exam date 2026, last date to apply, application form, vacancy | `cycle` (dates, vacancies, apply window, official PDF) |
| `/<exam>/admit-card/` | ssc cgl admit card, city intimation, how to download admit card | `cycle.updates` of type admit-card / city-slip + region-wise official links |
| `/<exam>/answer-key/` | ssc cgl answer key, answer sheet | answer-key dates, objection window, official links; later the marks-calculator link (S22) |
| `/<exam>/result/` | ssc cgl result, tier 1 result, score card | result dates, official PDF links, cut-off page link |

Files: `src/pages/[exam]/[update].astro` with `getStaticPaths()` over live exams × the 4 types.

## Tasks

### 1. Data model

- Extend `cycle.updates[]` with `type: 'notification'|'apply'|'admit-card'|'city-slip'|'answer-key'|'result'|'calendar'|'other'`, plus `date`, `title`, `url` (official), optional `stage`, optional `region`.
- Every entry needs an official URL.

### 2. Template

1. H1 with the cycle year, e.g. "SSC CGL Admit Card 2026 — Release Date, City Slip & Download Steps".
2. **Status box** at the top:
   - "Latest: <title> — <date>" with the official link;
   - or "Not released yet. Expected: <window from the official calendar>" if the calendar says so;
   - otherwise "We'll update this page on release day."
3. **Key dates table** for the type (from `cycle`).
4. **How-to steps** (evergreen, original) with official portal links. For admit card: region-wise links if the official site uses regional portals; link only to official domains.
5. **Timeline** of all updates for this exam cycle (newest first).
6. **"Meanwhile, practise"** CTA: mock tests, daily quiz, PYQs (keeps visitors on the site).
7. Last updated (exact date + time IST) + source line.
8. Related: other update pages of the exam, the calendar, cut-off.

**Gate:**

- the exam is live and `cycle.verified`;
- the page has at least one official update **or** an official expected window;
- `cycle.checkedOn` ≤ 45 days old during an active cycle.

Otherwise noindex + "being updated" banner.

### 3. Stale protection (automatic)

At build time, if an update page's latest entry is older than its expected next event and `checkedOn` is older than 45 days:

- show "Information may be outdated — check the official site";
- add the page to a `dist/stale-pages.json` report printed by `seo:check` as a warning.

### 4. Owner update workflow

Document it in `src/data/exams/UPDATING.md` (short, owner-facing):

> Tell Antigravity: "SSC CGL Tier 1 admit card released on 2026-09-20, official link <url>, regions: …". Antigravity adds one `updates` row, sets `checkedOn`, runs checks, commits and deploys. Same-day target.

Include a copy-paste template message. Also add the event to `src/data/calendars/*`.

### 5. Links

- Exam hub: a "Latest updates" box (top 3 updates) linking to the update pages.
- `ExamSubnav`: an "Updates" entry (dropdown or single link to notification).
- Calendar rows link to the matching update page.

## Do NOT

- No unofficial download links, no rumour dates, no copied notice text beyond facts. No fake "LIVE" labels.
- No separate URL per year: same URL every cycle, with the year only in the title.

## Acceptance criteria (tick here)

- [x] Owner commitment recorded (PROGRESS Decisions log).
- [x] 4 update page types for SSC CGL + JPSC; status box, dates, steps, timeline, CTA; gates + stale protection work (demonstrate with an old `checkedOn`).
- [x] `UPDATING.md` + template message; hub "Latest updates" box; subnav link.
- [x] check / test / build / seo:check / links:check pass. Screenshots (desktop + mobile).

## Report back

Rules §15 format.
