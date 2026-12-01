# Updating Exam Notifications, Admit Cards, Answer Keys & Results

To keep KKC Gyan's evergreen update pages accurate on release day, follow this same-day workflow:

## 1. Copy-paste message for Antigravity

> Update `<exam-slug>` (`ssc-cgl` or `jpsc`): `<type>` (`notification` / `admit-card` / `city-slip` / `answer-key` / `result`) released on `<YYYY-MM-DD>`. Title: `<short official title>`. Official URL: `<https://...>`. Stage/Region (optional): `<Tier 1 / NR>`. Set `checkedOn` to today, update `src/data/calendars/index.ts`, run all checks, and commit.

## 2. Manual steps

1. Open `src/data/exams/<slug>.ts` and add an entry to `cycle.updates[]` (newest first) with `type`, `date`, `title`, and official `url`.
2. Update `cycle.checkedOn` to today's ISO date (`YYYY-MM-DD`).
3. Update the matching row in `src/data/calendars/index.ts` if the event status or date changed.
4. Run `npm run check && npm test && npm run build && npm run seo:check && npm run links:check`.
5. Commit and deploy.
