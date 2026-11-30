# SSC CGL / JPSC Practice — Mobile → Astro Web App Migration Docs

> **Read this file first.** It explains what is being built, where everything lives, and in which order the other docs must be read.

> **🆕 Phase 2 — Website redesign (2026-11-30):** phase 1 (docs 00–08) is implemented through Stage 8. The UI is now being rebuilt as a modern exam-preparation **website** (top navigation, sections, footer). Start with [`website/W0_README.md`](website/W0_README.md). The design prototype is in `website/prototype/`, progress is tracked in `website/W5_TASKS_CHECKLIST.md`, and the prompt is in `website/W6_ANTIGRAVITY_PROMPT.md`. Docs 02, 04 and 06 still apply. 03 and 05 are superseded. The earlier `desktop/` plan was cancelled and deleted.

## 1. Goal (one paragraph)

Convert the existing **React Native mobile app** (`../../mobile`) and its **Express + MongoDB backend** (`../../backend`) into a **100% static, frontend-only web app** built with **Astro + React (react-native-web)**, hosted **free on Cloudflare Pages** on the owner's **new `.in` domain**. There is **no backend** in the new app: all questions ship as static JSON files, and all user progress (attempts, revision queue, marked questions, mock sessions, study plan, streak) is stored in the **browser (IndexedDB/localStorage)**. The web app must keep the **same UI, same features, same questions** as the mobile app.

## 2. Folder layout

```
1.SSC-CGL-APP/
├── mobile/                 ← SOURCE: React Native app (UI + screens)  — READ ONLY
├── backend/                ← SOURCE: Express/Mongo backend (business logic + question files) — READ ONLY
└── Astro-App/              ← TARGET: the new web app is built HERE
    └── Docs/               ← these docs
        ├── 00_README_START_HERE.md        (this file)
        ├── 01_APP_ANALYSIS.md             full scan of the current mobile app + backend
        ├── 02_DATA_MIGRATION.md           where questions come from + how to build static JSON
        ├── 03_ARCHITECTURE.md             Astro + react-native-web architecture, routing, storage
        ├── 04_LOCAL_ENGINE_SPEC.md        exact port of every backend algorithm to the browser
        ├── 05_SCREENS_UI_SPEC.md          screen-by-screen port spec + UI parity checklist
        ├── 06_DEPLOYMENT_CLOUDFLARE.md    build, Cloudflare Pages, .in domain, DNS, headers
        ├── 07_TASKS_CHECKLIST.md          ★ stage-by-stage task list — MARK TASKS [x] AS YOU GO
        ├── 08_ANTIGRAVITY_MASTER_PROMPT.md  the prompt to paste into Antigravity
        └── reference/
            └── hierarchy-snapshot.json    exams/stages/papers/subjects exported from MongoDB (2026-11-30)
```

**Never modify `mobile/` or `backend/`.** Only read from them. All new code goes inside `Astro-App/`.

## 3. Reading order for the AI agent (Antigravity)

1. `00_README_START_HERE.md` (this)
2. `01_APP_ANALYSIS.md` — understand what exists
3. `02_DATA_MIGRATION.md` — **critical**: the MongoDB question bank is gone, questions must be rebuilt from local files
4. `03_ARCHITECTURE.md`
5. `04_LOCAL_ENGINE_SPEC.md`
6. `05_SCREENS_UI_SPEC.md`
7. `06_DEPLOYMENT_CLOUDFLARE.md`
8. `07_TASKS_CHECKLIST.md` — then execute stage by stage

## 4. The tracking rule (mandatory)

`07_TASKS_CHECKLIST.md` is the single source of truth for progress.

- When a task is finished **and verified**, change `- [ ]` to `- [x]` and append ` — ✅ YYYY-MM-DD` plus a one-line note if useful.
- If a task is blocked or deviates from the spec, mark it `- [!]` and write the reason under the stage's **Notes** section.
- At the end of each stage, fill in the stage's **Stage result** line and add an entry to the **Progress Log** at the bottom of the file.
- Do not start Stage N+1 until every task of Stage N is `[x]` (or `[!]` with a written reason).

## 5. Critical findings from the scan (read before coding)

1. **The MongoDB question bank no longer exists.** The backend `.env` points to database `test`. In that database the `questions` (1,700 docs) and `topics` (49 docs) collections now belong to an **unrelated project** (React/Node.js interview questions). Even the live Render API (`ssc-cgl-app-backend.onrender.com`) returns **0 questions** for every SSC/JPSC subject. ⇒ Questions and topics **must be rebuilt from the local files** listed in `02_DATA_MIGRATION.md` (~4,600 questions found locally). Exams/stages/papers/subjects still exist in the DB and were exported to `reference/hierarchy-snapshot.json`.
2. **No backend means answers ship to the browser.** Acceptable for a free practice app. Do not try to "hide" answers.
3. **The UI must look the same.** Use `react-native-web` so the existing `StyleSheet` styles and `View/Text/TouchableOpacity` markup port almost verbatim (see `03_ARCHITECTURE.md`).
4. **Some React Native APIs do nothing on web** (`Alert.alert`, `BackHandler`, `StatusBar`, `RefreshControl`). They must be replaced — see `05_SCREENS_UI_SPEC.md §2`.
5. **Render cold-start UX must go.** Splash/Onboarding currently show "Waking up Render server / MongoDB" texts. Replace with local "Loading question bank" behaviour (no server).

## 6. Quick summary in Hinglish (owner ke liye)

- Naya web app `Astro-App/` me banega. Mobile aur backend folder ko chheda nahi jayega.
- Backend nahi hoga. Saare questions static JSON files me jayenge, aur user ka progress browser me save hoga.
- **Important:** aapke MongoDB `test` database ke `questions` aur `topics` collection ko kisi dusre project (React/Node interview app) ne overwrite kar diya hai. Isliye live app me abhi 0 questions dikh rahe hain. Web app ke questions local files (`backend/content`, `backend/src/content`, `backend/jpsc questions`, `backend/docs/question_papers/new questions.md`) se banenge.
- Hosting free Cloudflare Pages pe hogi, aur aapka `.in` domain Cloudflare DNS se connect hoga (steps `06_DEPLOYMENT_CLOUDFLARE.md` me hain).
- Antigravity ko `08_ANTIGRAVITY_MASTER_PROMPT.md` wala prompt dena hai. Wo stage by stage kaam karega aur `07_TASKS_CHECKLIST.md` me tasks tick karta jayega.
