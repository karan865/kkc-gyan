# Execution Plan V4: SEO fixes + "Exam Focus" (one exam at a time)

**Goal:** a student who picks SSC CGL sees only SSC CGL in menus, the home page, lists and search, so the site stays simple as more exams are added. Google must still see **every** page in full, exactly as today.

The rules from V3 still apply: `Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md`. Progress is tracked in `Docs/execution-plan/PROGRESS.md` (add rows R01–R05).

## The SEO-safe principle (read before every stage)

1. **Same HTML for everyone.**
   - Exam choice is stored in the browser (the existing exam preference) and applied by a small script after the HTML loads.
   - No server-side variation, no redirects based on the choice, no pages removed or noindexed because of it, no cloaking.
2. **Filter the chrome, not the content.**
   - Filter: header, mega menu, mobile menu, footer exam column, home sections, shared lists (`/mock-test/`, `/daily-quiz/`, `/questions/`, `/tools/`, `/exams/`), search, dashboard.
   - Exam pages themselves (`/jpsc/...`) always render fully.
3. **No intrusive interstitial.** The exam chooser is a small, dismissible bottom sheet / card:
   - never full-screen on first paint;
   - on Google landing pages, shown only after a delay or on the 2nd page view.
4. **Always reversible.** An exam chip in the header ("SSC CGL ▾") switches exam any time, plus a "Show all exams" option.
5. **No layout shift.** An inline pre-paint script sets `<html data-exam="ssc-cgl">` before render. Filtering uses CSS (`[data-exam-scope]`), so there is no flash and no CLS.

## Stages

| Stage | File | What | Size |
|---|---|---|:-:|
| R01 | `prompts/R01_seo-scan-and-fixes.md` | Fix regressions (legacy links), home/internal linking, titles/descriptions, structured data, missing pages | M |
| R02 | `prompts/R02_exam-focus-foundation.md` | Exam Focus store, pre-paint script, header exam chip, chooser sheet with timing rules | M |
| R03 | `prompts/R03_focus-chrome-and-app.md` | Filter header, menus, footer, search, dashboard + app screens by the chosen exam | M |
| R04 | `prompts/R04_focus-shared-pages.md` | Progressive filtering on home + shared hubs; "other exam" banner on exam pages | M |
| R05 | `prompts/R05_qa-seo-parity-and-ux.md` | Prove crawlers see identical full HTML, no CLS, all user journeys work; deploy readiness | S |

## Message to paste (new chat per stage; change only the stage file)

```text
Read these files fully, in this order, then execute the stage completely:
1. "mrmatch-backlinks-files/Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md"
2. "mrmatch-backlinks-files/Docs/execution-plan-v4/README.md"
3. "mrmatch-backlinks-files/Docs/execution-plan/PROGRESS.md"
4. "mrmatch-backlinks-files/Docs/execution-plan-v4/prompts/R01_seo-scan-and-fixes.md"
Follow every rule. Run check / test / build / seo:check / links:check. Tick the acceptance boxes in the
stage file, add an R-row to PROGRESS.md, commit once ("v4(R01): …"), send the report (rules §15) and STOP.
```

Project root is `mrmatch-backlinks-files/`. Run npm commands inside it.
