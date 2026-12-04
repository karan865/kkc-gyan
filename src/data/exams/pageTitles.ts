export interface ExamPageTitleEntry {
  title: string;
  h1: string;
  description?: string;
}

/**
 * Explicit title, H1, and meta description overrides for indexed sectional
 * mock, subject practice, and practice hub pages (guide G1).
 */
export const SUBJECT_PAGE_TITLES: Record<string, ExamPageTitleEntry> = {
  'ssc-cgl/mock-test/english': {
    title: 'SSC CGL English Mock Test & Quiz: Free 25-Question Test',
    h1: 'SSC CGL English Mock Test & Quiz: 25 Questions in 15 Minutes (Free)',
    description:
      'Free SSC CGL English mock test: 25 Qs in 15 minutes from cloze test, reading comprehension, error spotting, idioms and more. Answer review, no login.',
  },
  'ssc-cgl/mock-test/general-awareness': {
    title: 'SSC CGL GK Quiz: Free General Awareness Mock Test',
    h1: 'SSC CGL GK Quiz: General Awareness Mock Test (25 Questions, 15 Minutes)',
    description:
      'Free SSC CGL GK quiz: timed 25-question General Awareness tests on polity, history, geography, science and economy, with answer review. No login.',
  },
  'ssc-cgl/mock-test/maths': {
    title: 'SSC CGL Maths Mock Test: Free Quant Sectional (25 Qs)',
    h1: 'SSC CGL Maths Mock Test: Quantitative Aptitude, 25 Questions in 15 Minutes',
    description:
      'Free SSC CGL maths mock test: 25 quant questions in 15 minutes from geometry, algebra, trigonometry, profit & loss and more. Answer review, no login.',
  },
  'ssc-cgl/mock-test/reasoning': {
    title: 'SSC CGL Reasoning Mock Test Free: 25 Qs in 15 Minutes',
    h1: 'SSC CGL Reasoning Mock Test: General Intelligence, 25 Questions in 15 Minutes',
    description:
      'Free SSC CGL reasoning mock test: 25 questions in 15 minutes on analogy, series, coding-decoding, blood relations and more. Answer review, no login.',
  },
  'ssc-cgl/practice': {
    title: 'SSC CGL Questions with Answers: Free Practice Sets & MCQs',
    h1: 'SSC CGL Practice Questions & Practice Sets with Answers',
    description:
      'Free SSC CGL practice questions with answers: {total} MCQs across Maths, Reasoning, English and GK, topic-wise & printable PDF sets. No login.',
  },
  'ssc-cgl/practice/general-awareness': {
    title: 'SSC CGL GK Questions: General Awareness with Answers',
    h1: 'SSC CGL General Awareness & GK Questions with Answers',
  },
  'ssc-cgl/practice/maths': {
    title: 'SSC CGL Maths Questions with Solutions: Free Practice Set',
    h1: 'SSC CGL Maths Questions with Solutions (Quantitative Aptitude)',
  },
  'ssc-cgl/practice/reasoning': {
    title: 'SSC CGL Reasoning Practice Set: Free Questions with Answers',
    h1: 'SSC CGL Reasoning Practice Set & Questions with Answers',
  },
  'jpsc/practice': {
    title: 'JPSC Questions & Answers: Prelims Practice (Hindi + English)',
    h1: 'JPSC Prelims Questions with Answers: Topic-wise Practice',
    description:
      'Free JPSC prelims practice: {total} questions with answers across History, Jharkhand GK, Geography, Polity and more; {hindi} in Hindi + English. No login.',
  },
};
