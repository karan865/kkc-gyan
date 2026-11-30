# 04 — Local Engine Spec (browser port of the backend)

The engine lives in `src/engine/`. It replaces every backend endpoint. The **API modules** in `src/mobile/services/api/*.ts` keep the exact exported names and signatures of `mobile/src/services/api/*.ts` and simply `return engine.xxx(...)` (async). Return values must match the types in `mobile/src/types/*` (the unwrapped `data` of the old HTTP responses).

Read the original code while porting — it is the reference implementation:
`backend/src/services/{questionSelectionService,practiceService,mockTestService,performanceService,revisionService,dailyStudyPlanService,studyStreakService}.ts` and `backend/src/controllers/{subject,topic,studyPlan,…}Controller.ts`.

Errors: throw `new ApiError(message, status?)` (keep the class from `apiClient.ts`) with the **same messages** the backend sent (e.g. `'Not enough questions available for this test.'`), so screens' error UIs keep working.

There is a single local user. Ignore `userId` / `x-guest-id` (or keep a constant `'local'`).

---

## 1. Stored record types

```ts
interface QuestionAttempt {
  id: string;                       // crypto.randomUUID()
  questionId: string; examId: string; stageId: string; paperId: string;
  subjectId: string; topicId: string;
  selectedAnswer: 'A'|'B'|'C'|'D'; correctAnswer: 'A'|'B'|'C'|'D';
  isCorrect: boolean; marks: number;
  difficulty: 'Easy'|'Medium'|'Hard';
  source: 'PRACTICE' | 'MOCK_TEST';
  sessionId?: string;
  attemptedAt: string;              // ISO
}
interface QuestionRevision {
  questionId: string; examId: string; subjectId: string; topicId: string;
  status: 'DUE' | 'SCHEDULED' | 'MASTERED';
  revisionLevel: number;            // 1..5
  nextRevisionAt: string;           // ISO
  lastAttemptAt: string;
  lastRevisionCorrect: boolean;
  totalRevisionAttempts: number; correctRevisionAttempts: number; wrongRevisionAttempts: number;
}
interface MarkedQuestion { questionId: string; subjectId: string; userSelectedAnswer: 'A'|'B'|'C'|'D'|null; source: 'PRACTICE'|'MOCK_TEST'; isMarked: true; updatedAt: string; }
interface MockSession {
  sessionId: string; testType: string; examSlug: string; paperSlug: string; examTitle?: string;
  scoringConfig: { correctMarks: number; wrongMarks: number /* positive */; unansweredMarks: number };
  status: 'IN_PROGRESS' | 'COMPLETED';
  isContinuous: boolean;            // JPSC = true (one timer), SSC Tier-1 = false (sequential sections)
  currentSectionIndex: number;
  totalDurationMinutes: number;
  sections: { sectionIndex: number; subjectSlug: string; name: string; durationMinutes: number;
              startedAt: string | null; expiresAt: string | null; isLocked: boolean; questionIds: string[] }[];
  answers: Record<string, { selectedAnswer: 'A'|'B'|'C'|'D'|null; isMarkedForReview: boolean; updatedAt: string }>;
  startedAt: string; expiresAt: string; submittedAt?: string;
  scoreSummary?: MockScoreSummary;  // type from mobile/src/types/mockTest.ts
  updatedAt: string;
}
interface DailyPlan {
  id: string; examSlug: string; dateKey: string;
  goalQuestions: number; requestedGoal: 20|35|50; completedQuestions: number;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'; estimatedMinutes: number;
  items: { id: string; type: StudyPlanItemType; title: string; subjectId?: string; subjectName?: string;
           topicId?: string; topicName?: string; difficulty?: 'Easy'|'Medium'|'Hard';
           questionCount: number; completedCount: number; priority: number; completed: boolean }[];
  createdAt: string;
}
interface StudyStreak { currentStreak: number; longestStreak: number; lastCompletedDate: string | null; totalCompletedDays: number; }
```

Helpers: `todayKey()` = **local** date `YYYY-MM-DD` (fix B3); `yesterdayKey(key)`; `addDays(date, n)`; `shuffle()` = Fisher-Yates; `sample(arr, n)` = shuffle + slice.

## 2. Subjects & topics (`subjectApi`)

`getSubjects(examSlug, stageSlug?, paperSlug?)` — port `subjectController.getSubjects`:
- Unknown exam ⇒ `[]`. No exam ⇒ default `ssc-cgl`.
- Filter by stage/paper slug when given and not `'all'`.
- Return populated subject objects (see `02 §3`) with `totalQuestions` from `hierarchy.json` (no need to load question files).
- Sort: `stageId.order` → `paperId.order` → `order`.

`getTopics(subjectId, examSlug)` — port `topicController.getTopicsBySubject`: topics of that subject (accept slug), `isActive`, sorted by `order`, with `totalQuestions`. Unknown subject ⇒ throw `ApiError('Subject not found or is inactive', 404)`.

## 3. Practice selection (`practiceApi.startPractice`) — port `selectPracticeQuestions` exactly

Input `{ subjectId, topicId, difficulty, count = 25, examId? }`.

1. Validate difficulty ∈ Easy/Medium/Hard else `ApiError('Difficulty must be Easy, Medium, or Hard', 400)`.
2. `isMiniMock = subjectId === 'mini-mock' || topicId === 'mixed'`. If mini mock and no `examId` ⇒ use today's plan's exam, else active exam.
3. Pool:
   - normal: questions with that `subjectId` + `topicId` (load the subject file). Unknown subject/topic ⇒ 404 errors with the backend messages.
   - mini mock: all questions of the exam (load all exam subject files).
4. `totalInTopic = pool.length`; if 0 ⇒ throw `ApiError('Not enough questions available for this test.', 400)` (backend returned `success:false` → client threw).
5. `eligibleInDifficulty = pool.filter(difficulty)`; if `count > 100 && eligible < count` ⇒ same error.
6. `target = min(max(1, count), totalInTopic)`.
7. `attempted = Set(questionIds of attempts)` filtered by `topicId` (normal) or by `examId` (mini mock).
8. Fill in this order until `target` reached, sampling randomly inside each bucket:
   a. same difficulty, unseen → `unseenCount += n`
   b. same difficulty, attempted → `reviewCount += n`
   c. other difficulties, unseen (excluding already selected) → `unseenCount`
   d. other difficulties, attempted (excluding already selected) → `reviewCount`
9. Shuffle final list. **Strip** `correctAnswer`, `explanation`, `explanation_hi` from returned questions (keep parity with the API contract, even though the data is local).
10. Return `{ totalQuestions, questions, selectionInfo: { unseenCount, reviewCount, totalEligible: eligibleInDifficulty } }`.

## 4. Practice answer & bookmark

`practiceApi.answerQuestion({ questionId, selectedAnswer })` — port `evaluateAnswer`:
- Validate option; find question (else `ApiError('Question not found or is inactive', 404)`).
- `isCorrect`, `marks = isCorrect ? 1 : 0`.
- `recordPracticeAttempt(...)` (§6.1) then if wrong `recordMistakeForRevision(...)` (§5.1). Failures here must not break the answer response.
- Return `{ isCorrect, selectedAnswer, correctAnswer, marks, explanation, explanation_hi }`.

`practiceApi.markQuestion({ questionId, userSelectedAnswer, isMarked = true })` — port `toggleMarkQuestion`: `isMarked false` ⇒ delete from `v1:marked`; else upsert `{ userSelectedAnswer ?? null, source: 'PRACTICE', isMarked: true, updatedAt }`. Return `{ questionId, isMarked }`.

## 5. Revision (spaced repetition) — port `revisionService.ts`

Intervals: `REVISION_INTERVALS_DAYS = {1:1, 2:3, 3:7, 4:14, 5:30}`.

5.1 `recordMistakeForRevision(questionId)`: upsert revision → `status 'SCHEDULED', revisionLevel 1, nextRevisionAt = now + 1 day, lastAttemptAt = now, lastRevisionCorrect = false`; counters initialised to 0 only on insert.

5.2 `getRevisionSummary(examSlug)`: due = revisions of that exam with `status !== 'MASTERED' && nextRevisionAt <= now`. Return `{ dueCount, criticalCount (level 1 or wrongRevisionAttempts >= 2), topicCount (distinct topicId), lastRevisionAt (max lastAttemptAt of all revisions), hasRevision: dueCount > 0 }` (all zeros/null when none due).

5.3 `startRevisionSession(limit = 10, examSlug)`: `cap = clamp(limit, 1, 25)`; due list sorted by `revisionLevel asc, nextRevisionAt asc`; take first `cap*2`, map to question objects (strip answer/explanation) + `{ revisionLevel, nextRevisionAt, wrongRevisionAttempts }`, keep first `cap`, shuffle. Return `{ totalQuestions, questions, revisionInfo: { dueCount, selectedCount } }`.

5.4 `submitRevisionAnswer(questionId, selectedAnswer)`: `isCorrect`, `marks 1/0`, `recordPracticeAttempt` (source PRACTICE). Revision record (create level 1 if missing): `total++`, `lastAttemptAt = now`;
- correct: `correct++`, `lastRevisionCorrect = true`; if `level >= 5` ⇒ `MASTERED`, `next = now + 60 d`; else `level++`, `next = now + INTERVAL[level]` days, `SCHEDULED`.
- wrong: `level = 1`, `wrong++`, `lastRevisionCorrect = false`, `SCHEDULED`, `next = now + 1 d`.
Return answer fields + `revision: { revisionLevel, nextRevisionAt, status }`.

5.5 `getRevisionStats(examSlug)`: `{ dueToday, mastered, inRevision (status !== MASTERED), totalMistakes (all) }`.

## 6. Performance — port `performanceService.ts`

6.1 `recordPracticeAttempt(questionId, selectedAnswer, isCorrect, marks)`: if an attempt for the same `questionId` + `selectedAnswer` exists within the last **3 seconds** ⇒ return it (duplicate guard). Else append attempt with question's exam/stage/paper/subject/topic/difficulty, `source 'PRACTICE'`.

6.2 `recordMockTestAttempts(session)`: for each answered question (selectedAnswer not null) not already recorded for that `sessionId`: `marks = correct ? scoring.correctMarks : -scoring.wrongMarks`, `source 'MOCK_TEST'`, `attemptedAt = answer.updatedAt`; wrong ⇒ `recordMistakeForRevision`.

6.3 `getUserPerformance(examSlug = 'ssc-cgl')`:
- Scope: attempts whose `subjectId` ∈ active subjects of the exam; topics must exist in hierarchy.
- Per topic: attempted/correct/wrong, lastAttempted, `difficultyBreakdown[Easy|Medium|Hard] = {attempted, correct, accuracy}`; `accuracy = round1(correct/attempted*100)`; `status = classifyWeaknessStatus(accuracy, attempted)`; `priorityScore = round2((100 - accuracy) * log10(attempted + 1))` (0 if attempted 0).
- `classifyWeaknessStatus`: `attempts < 5 ⇒ INSUFFICIENT_DATA`; `< 50 ⇒ CRITICAL`; `< 70 ⇒ NEEDS_PRACTICE`; `< 85 ⇒ GOOD`; else `STRONG`.
- `weakTopics` = CRITICAL or NEEDS_PRACTICE sorted by `priorityScore desc`.
- Per subject (all active subjects of exam, zeros if none): attempted/correct/wrong/accuracy/totalMarks/`averageMarks = round2(totalMarks/attempted)`.
- Per difficulty totals + accuracy.
- `topics` sorted by `attempted desc`. `hasEnoughData = totalAttempted >= 5`. `totalQuestions = totalAttempted`. `totalMarks` rounded 2.

6.4 `getRecommendedPractice(examSlug)` — port the full decision tree (weak topic → CRITICAL Easy-accuracy rule → Medium; else GOOD topic ⇒ Hard; else first topic ⇒ Medium; no data ⇒ first topic of first subject of the exam ⇒ Easy with "Kickstart your <exam name> preparation…" text; final fallback "General Practice"). **Copy the `reason` strings verbatim.** Difficulty fallback: if fewer than 5 questions in chosen difficulty, try `Medium, Easy, Hard` and take the first with ≥ 5. `questionCount = available >= 10 ? 10 : 5`. Returns a single object (the home screen also handles an array).

6.5 `getTopicPerformance(topicId)`: per-topic metric from that topic's attempts (same fields). Unknown topic ⇒ `null`.

## 7. Mock tests — port `mockTestService.ts`

### 7.1 Blueprints (`mockBlueprints.ts`)

| Key (MockInstructions) | examSlug / paperSlug | Mode | Sections / quotas | Duration | Scoring |
|---|---|---|---|---|---|
| `ssc-tier-1` | `ssc-cgl` / `tier-1` | sequential (4 sections) | 0 Reasoning `reasoning` 25 · 1 General Awareness `general-awareness` 25 · 2 Quantitative Aptitude `quantitative-aptitude` 25 · 3 English Comprehension `english` 25 | 15 min **per section** (60 total) | +2 / −0.5 / 0 |
| `jpsc-paper-1` | `jpsc` / `paper-1` (questions from paper `gs-1`) | continuous | `prelims-gs1-history` 15 · `prelims-gs1-geography` 10 · `prelims-gs1-polity` 10 · `prelims-gs1-economy` 10 · `prelims-gs1-science` 15 · `prelims-gs1-jharkhand` 10 · `prelims-gs1-current` 15 · `prelims-gs1-misc` 15 | 120 min | +2 / 0 / 0 |
| `jpsc-paper-2` | `jpsc` / `paper-2` (questions from paper `gs-2`) | continuous | the 16 `prelims-gs2-*` subjects with their `questionCount` from hierarchy (8,7,5,5,5,3,5,12,10,6,5,5,5,7,5,7 = 100) | 120 min | +2 / 0 / 0 |

Section names = subject names from hierarchy (SSC uses the names in the table).

**Quota shortfall rule** (needed because GS-II has only ~100 questions spread unevenly): take `min(quota, available)` per subject; then distribute the missing count over subjects that still have unused questions (round-robin in blueprint order) until total = 100 or the pool is exhausted. If the final total < 100, still start the test and show a small notice on MockInstructions/MockTest: "This paper currently has N questions." SSC Tier-1 keeps the strict rule: each section must have 25, else throw `ApiError('Not enough questions … <section>', 400)` — the data has 386+ per subject, so this never triggers.

### 7.2 `startMockTest({ testType, examId, paperId })`

- Resolve blueprint from `paperId` (`tier-1`, `paper-1`, `paper-2`) or `examId` default (`ssc-cgl` → tier-1, `jpsc` → paper-1).
- Sample questions per section; questions in a section keep the sampled order.
- Sequential: section 0 `startedAt = now, expiresAt = now + 15 min`; other sections `startedAt/expiresAt = null` until reached (B2 fix). Continuous: every section `startedAt = now, expiresAt = now + duration`.
- Persist the `MockSession` (status IN_PROGRESS) **before** navigating.
- Return `MockStartResponse` (mobile type): `{ sessionId, testType, examSlug, paperSlug, examTitle, totalQuestions, totalDurationMinutes, currentSectionIndex, scoringConfig, sections[{…, questionCount, startedAt, expiresAt, isLocked}], questions[sanitised: _id, sectionIndex, subjectSlug, topicId, text/options EN+HI, difficulty] }`.
- `getStartResponse(sessionId)` rebuilds the same object from storage (used by `/mock/test?session=` on load/refresh). If the session is COMPLETED, redirect to `/mock/result?session=`.

### 7.3 `saveAnswer({ sessionId, questionId, selectedAnswer, isMarkedForReview })`

Port the validations: session exists & IN_PROGRESS; target section found; section expired ⇒ lock + `ApiError('SECTION_LOCKED_EXPIRED')`; locked ⇒ error; sequential exam ⇒ only the current section is writable; option valid or null. Upsert answer with `updatedAt`. Return `{ success, sessionId, questionId, selectedAnswer, isMarkedForReview }`. Write to storage immediately (resume after refresh).

### 7.4 `advanceSection(sessionId, currentSectionIndex)`

Lock current; if a next section exists: `currentSectionIndex++` and (sequential) start its clock (`startedAt = now`, `expiresAt = now + 15 min`). Return `{ success, sessionId, currentSectionIndex, isFinalSection, sections[{sectionIndex, name, isLocked}] }`.

### 7.5 `submitMockTest(sessionId)`

Idempotent (return stored `scoreSummary` if COMPLETED). Per section: correct/wrong/unanswered, `marks = round2(c*correctMarks − w*wrongMarks + u*unansweredMarks)`, `accuracy = attempted>0 ? round1(c/attempted*100) : 0`. Totals, `maxMarks = totalQuestions * correctMarks`, overall accuracy on attempted. Mark COMPLETED, lock all sections, `submittedAt`, save, then `recordMockTestAttempts`. Return `MockScoreSummary`.

### 7.6 `getMockReview(sessionId)`

Requires COMPLETED (else `ApiError('SESSION_NOT_COMPLETED')`). For each question in section order: full question + `userSelectedAnswer, correctAnswer, isCorrect, isMarkedForReview, marksAwarded (+correct / −wrong / unanswered), explanation || 'Detailed step-by-step solution.'`.

### 7.7 `getMarkedQuestions(sessionId?, examSlug?)`

Port exactly: practice marks (newest first) + marked-for-review answers of the given session or, if none given, of the **most recently updated session that has any marked answer**. Filter by exam. De-dup by questionId (practice first). Practice items: `sectionIndex 0`, `marksAwarded = selected ? (correct ? 1 : 0) : 0`. Mock items: section info from session, `marksAwarded = selected ? (correct ? 2 : -0.5) : 0` (backend hard-codes 2/−0.5; keep). Return `{ sessionId, totalMarked, questions }`.

## 8. Daily study plan — port `dailyStudyPlanService.ts`

Plans are per `examSlug + todayKey()`.

`generateDailyPlan(goal = 35, force = false, examSlug)`:
- `goal ∈ {20,35,50}` else 35. Return existing plan unless `force`.
- `perf = getUserPerformance(examSlug)`.
- **`perf.totalAttempted < 5`**: subjects of the exam that have ≥ 1 topic, sorted by order; `per = floor(goal / n)`; last subject gets the remainder; for each subject take its first topic (by order); `allocated = min(count, available > 0 ? available : count)`; item `BALANCED_PRACTICE`, title `"<subject> Foundation"`, difficulty Easy, priority 50. ⚠ Skip subjects whose first topic has **0 questions** (web data has empty subjects such as JPSC Mains/SSC Tier-2 non-maths — otherwise the plan would point to empty practice). Redistribute the skipped share to the remaining subjects so the goal is kept. Log this as an intentional deviation.
- **else** (`remaining = goal`):
  1. REVISION: `due = startRevisionSession`-style due count; if > 0: `n = min(due, max(1, min(10, floor(goal*0.35))))`; item "Today's Spaced Revision", priority 100.
  2. Up to 2 WEAK_TOPIC items (iterate `weakTopics`, stop when `remaining < 4`): `target = min(10, remaining)`, difficulty CRITICAL ? Easy : Medium, only if topic has ≥ 4 questions, `allocated = min(target, available, remaining)`, title = topic name, priority CRITICAL ? 90 : 75.
  3. If `remaining >= 5`: RECOMMENDED from `getRecommendedPractice` if topic not already included and `availableQuestions >= 4`; `allocated = min(remaining, 10, available)`; priority 65.
  4. If `remaining >= 5`: BALANCED_PRACTICE for the least-attempted subject (first topic by order, ≥ 4 questions); title `"<subject> Practice"`, Medium, priority 50.
  5. If `remaining >= 5`: MINI_MOCK with all remaining, title `jpsc ? 'Prelims Mini Mock Sprint' : 'Tier-1 Mini Mock Sprint'`, priority 40. Else if `remaining > 0`: add the remainder to the first non-REVISION item.
- Sort items by priority desc; `goalQuestions = sum(questionCount)`; `estimatedMinutes = round(total * 1.2)`; status NOT_STARTED; `completedQuestions 0`; each item gets `id = crypto.randomUUID()`.

`getTodayStudyPlan(examSlug)` / `getStudyPlanProgress(examSlug)` → existing or generated (goal 35) plan as `DailyStudyPlanSummary` (`remainingQuestions = max(0, goal − completed)`, `progressPercent = round(completed/goal*100)`, items with `remainingCount`).

`startStudyPlan(examSlug)`: NOT_STARTED → IN_PROGRESS; return `{ plan, nextItem }` (first not completed, else first).

`completeStudyPlanItem(itemId, answeredCount = 1)`: item of **today's plan of the active exam** (search all of today's plans if not found); `completedCount += max(1, answeredCount)`, cap at `questionCount` and mark completed; `completedQuestions = Σ completedCount`; if all completed or `completedQuestions >= goalQuestions` ⇒ COMPLETED (and `completedQuestions = goalQuestions`) and call `recordDailyGoalCompletion(dateKey)`; else IN_PROGRESS. Unknown item ⇒ `ApiError('Study plan item not found', 404)`. Return `{ plan, updatedItem, nextItem }` with items in summary shape.

`updateDailyGoal(goal, examSlug)`: validate {20,35,50} (else `ApiError('Daily goal must be 20, 35, or 50 questions', 400)`), regenerate with `force = true`, return progress summary.

`generateStudyPlan(goal, force, examSlug)`: = `generateDailyPlan`.

## 9. Streak — port `studyStreakService.ts`

`getStudyStreak()`: none ⇒ zeros/false. `last === today` ⇒ `todayCompleted true`, streak = stored; `last === yesterday` ⇒ false, stored; else streak 0. Return `{ currentStreak, longestStreak, totalCompletedDays, todayCompleted }`.

`recordDailyGoalCompletion(dateKey = today)` = `calculateStreakUpdate`: same day ⇒ unchanged; `last === yesterday(dateKey)` ⇒ `current + 1` else 1; `longest = max`; `total + 1`; `last = dateKey`.

`completeDailyGoal()` (API) = `recordDailyGoalCompletion()`.

Streak is global (not per exam), as in the backend.

## 10. Unit tests (vitest) — required in Stage 3

Port the intent of `backend/src/scripts/test*Flow.ts`:
- selection: unseen-first, review fill, mini mock, cap to pool, error on empty pool.
- revision: level progression 1→2→…→MASTERED, reset on wrong, due filtering.
- performance: status thresholds, priority score, weak-topic ordering.
- mock: SSC sequential locks + expiry, JPSC continuous, scoring (+2/−0.5 and +2/0), shortfall redistribution, idempotent submit, review marks.
- study plan: new-user plan, experienced plan composition, completion → streak.
- streak: consecutive days, gap reset, same-day idempotency.
Use a fake clock (`vi.useFakeTimers()`) and an in-memory storage adapter.
