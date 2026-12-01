# FINAL prompt for Codex (paste into a new chat; Agent mode, highest reasoning)

```text
You are hardening my website against Google penalties and core-update losses BEFORE launch.
My other site lost ~99% of impressions in Google's November 2026 core update. This one must not.
Project root: "mrmatch-backlinks-files/" (run npm commands inside it). "mobile/" and "backend/" are
read-only.

READ FULLY, IN THIS ORDER, BEFORE ANY CODE:
1. mrmatch-backlinks-files/Docs/seo-safety/README.md
2. mrmatch-backlinks-files/Docs/seo-safety/01_NEVER_DO.md   ← hard rules
3. mrmatch-backlinks-files/Docs/seo-safety/02_MUST_DO.md
4. mrmatch-backlinks-files/Docs/seo-safety/03_AUDIT_2026-12-02.md  ← what is wrong today
5. mrmatch-backlinks-files/Docs/seo-safety/04_LAUNCH_GATE.md
6. mrmatch-backlinks-files/Docs/execution-plan/00_RULES_FOR_ANTIGRAVITY.md and PROGRESS.md
Then execute these prompt files IN ORDER, each completely, one commit per prompt:
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-01_launch-phase-and-thin-doorway-cleanup.md
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-02_dedupe-and-unique-content.md
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-03_trust-honesty-eeat.md
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-04_technical-signals.md
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-05_seo-guard-automated-checks.md
  mrmatch-backlinks-files/Docs/seo-safety/prompts/SEO-06_launch-verification-and-monitoring.md (only the
  "Before launch (agent)" part — then STOP for my sign-off)

ABSOLUTE RULES:
- Never game a check. Don't truncate or pad titles/descriptions automatically, don't append shared
  sentences, don't lower thresholds in indexing.ts or seo:guard. If a page can't pass, make it
  noindex or improve its real content.
- Never invent facts, people, credentials, reviewers, emails or dates. Owner data comes ONLY from
  Docs/execution-plan/OWNER_INPUTS.md. If it is missing, stop and ask me; keep the build failing on
  placeholders (seo:guard G7) rather than shipping fake data.
- Never label practice/generated questions as PYQ; never change question IDs or answers.
- Static HTML must be identical for every visitor (Exam Focus stays client-side; parity:check must pass).
- src/engine/* stays frozen. Use src/site/lib/routes.ts for links. Keep the existing design.
- Don't deploy, don't push, don't contact Google. I launch only after the gate is fully green.

AFTER EACH PROMPT run:
npm run check && npm test && npm run build && npm run seo:check && npm run links:check && npm run parity:check
(+ npm run seo:guard once SEO-05 exists — then re-run it for all earlier work too).
All must pass. Add a row to Docs/seo-safety/CHANGELOG.md and PROGRESS.md, commit ("seo(SEO-0x): …").

FINAL REPORT (then STOP):
1. Indexable URL count before → after, grouped by page type (attach Docs/seo-safety/PHASE1_URLS.md).
2. seo:guard results (Docs/seo-safety/GATE_REPORT.md), incl. boilerplate share per template and
   near-duplicate pairs before → after.
3. Every claim/text you changed on About/Contact/Editorial/descriptions.
4. The exact list of human items I must do before launch (owner data, contact email, REVIEW_LOG rows,
   spot-checks, preview-deploy redirect test).
5. Anything you could not do and why. Never tick a box without evidence.
```
