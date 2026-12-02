/**
 * Keyword gate (added 2026-12-02).
 *
 * A page may be indexed only if it targets at least one keyword from the filtered
 * keyword research (Docs/Keyword-research/filtered-keywords/). Everything else is
 * rendered with `noindex, follow` so a brand-new domain sends Google only pages that
 * can earn impressions. The full page → keyword map, with volume and KD, lives in
 * Docs/Keyword-research/INDEX_PLAN_keyword-targeted-pages.md.
 *
 * This gate only ever removes pages from the index. A listed page still needs to pass
 * the launch phase (launchPhase.ts) and its own quality decision (verified facts,
 * question counts…) before it is indexed.
 *
 * To index a new page: add its target keywords to the filtered CSVs, then add its path here.
 */
export const KEYWORD_TARGETED_PATHS: ReadonlySet<string> = new Set([
  // Home and trust pages (brand queries and E-E-A-T; not keyword-mapped)
  '/',
  '/about/',
  '/contact/',
  '/editorial-policy/',

  // Common
  '/exams/',
  '/mock-test/',
  '/mock-test/cbt-exam-demo/',
  '/daily-quiz/',
  '/current-affairs/',
  '/mobile-app/',
  '/questions/',
  '/questions/average/',
  '/questions/general-awareness/',
  '/questions/maths/',

  // Tools
  '/tools/typing-test/',
  '/tools/typing-test/ssc-cgl/',
  '/tools/typing-test/ssc-chsl/',
  '/tools/photo-signature-resizer/ssc/',

  // SSC family
  '/ssc/',
  '/ssc/mock-test/',
  '/ssc/exam-calendar/',

  // SSC CGL
  '/ssc-cgl/',
  '/ssc-cgl/mock-test/',
  '/ssc-cgl/mock-test/english/',
  '/ssc-cgl/mock-test/general-awareness/',
  '/ssc-cgl/mock-test/maths/',
  '/ssc-cgl/mock-test/reasoning/',
  '/ssc-cgl/practice/',
  '/ssc-cgl/practice/general-awareness/',
  '/ssc-cgl/practice/maths/',
  '/ssc-cgl/practice/reasoning/',
  '/ssc-cgl/daily-quiz/',
  '/ssc-cgl/previous-year-papers/',
  '/ssc-cgl/syllabus/',
  '/ssc-cgl/exam-pattern/',
  '/ssc-cgl/eligibility/',
  '/ssc-cgl/cut-off/',
  '/ssc-cgl/salary/',
  '/ssc-cgl/how-to-apply/',
  '/ssc-cgl/books/',
  '/ssc-cgl/notification/',
  '/ssc-cgl/admit-card/',
  '/ssc-cgl/answer-key/',
  '/ssc-cgl/result/',

  // JPSC
  '/jpsc/',
  '/jpsc/practice/',
  '/jpsc/previous-year-papers/',
  '/jpsc/syllabus/',
  '/jpsc/exam-pattern/',
  '/jpsc/eligibility/',
  '/jpsc/cut-off/',
  '/jpsc/salary/',
  '/jpsc/how-to-apply/',
  '/jpsc/books/',
  '/jpsc/notification/',
  '/jpsc/admit-card/',
  '/jpsc/answer-key/',
  '/jpsc/result/',
]);

const normalize = (path: string): string => (path.endsWith('/') ? path : `${path}/`);

export const isKeywordTargeted = (path: string): boolean => KEYWORD_TARGETED_PATHS.has(normalize(path));
