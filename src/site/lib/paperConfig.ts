import { sscCglConfig } from '../../data/exams/ssc-cgl';
import { jpscConfig } from '../../data/exams/jpsc';
import type { ExamPaper } from '../../data/exams/types';

/** Paper instructions (ported from the mobile MockInstructionsScreen PAPERS map). Shared by the
 * instructions page and the in-exam Instructions dialog. */
export interface PaperConfig {
  title: string;
  subtitle: string;
  totalQuestions: number;
  durationText: string;
  correctMarks: number;
  wrongMarks: number;
  hasNegative: boolean;
  sections: { name: string; qs: number; marks: number; time: string }[];
  rules: string[];
}

export function getPaperConfig(examSlug: string, paperSlug: string): PaperConfig {
  const isSsc = examSlug === 'ssc-cgl' || paperSlug === 'tier-1';
  const isJpsc2 = paperSlug === 'paper-2';
  return isSsc
    ? {
        title: 'SSC CGL Tier-I Simulation',
        subtitle: 'Timed 4-section practice engineered precisely to mirror the official SSC CGL examination.',
        totalQuestions: 100,
        durationText: '60 min (4 sections × 15 min)',
        correctMarks: 2,
        wrongMarks: 0.5,
        hasNegative: true,
        sections: [
          { name: 'General Intelligence & Reasoning', qs: 25, marks: 50, time: '15 min' },
          { name: 'General Awareness', qs: 25, marks: 50, time: '15 min' },
          { name: 'Quantitative Aptitude', qs: 25, marks: 50, time: '15 min' },
          { name: 'English Comprehension', qs: 25, marks: 50, time: '15 min' },
        ],
        rules: [
          'Sections open one after another. When a section’s 15 minutes end, it is locked and the next section opens automatically.',
          'You may submit a section early; you cannot return to a submitted section.',
          'An answer is recorded only when you press Save & Next or Mark for Review & Next in Real Exam mode.',
          'Questions that are "Answered & Marked for Review" are evaluated for the final score.',
          'The test is submitted automatically when the last section’s timer reaches zero.',
          'Your progress is saved locally — you can resume after an accidental browser reload.',
        ],
      }
    : isJpsc2
    ? {
        title: 'JPSC Prelims Paper II — Jharkhand Special',
        subtitle: 'Comprehensive Jharkhand statehood, tribal governance, CNT/SPT land laws and history exam.',
        totalQuestions: 100,
        durationText: '120 min continuous',
        correctMarks: 2,
        wrongMarks: 0,
        hasNegative: false,
        sections: [
          { name: 'Traditional Tribal Governance Systems', qs: 14, marks: 28, time: 'Continuous' },
          { name: 'Jharkhand Movements & Freedom Fighters', qs: 13, marks: 26, time: 'Continuous' },
          { name: 'Land Laws (CNT Act 1908 & SPT Act 1949)', qs: 14, marks: 28, time: 'Continuous' },
          { name: 'Jharkhand Geography, Rivers & Relief', qs: 12, marks: 24, time: 'Continuous' },
          { name: 'Mines, Minerals & Major Industries', qs: 13, marks: 26, time: 'Continuous' },
          { name: 'State Government Welfare Schemes', qs: 12, marks: 24, time: 'Continuous' },
          { name: 'Forest, Wildlife & Environmental Disaster', qs: 12, marks: 24, time: 'Continuous' },
          { name: 'Culture, Sports & Miscellaneous Jharkhand GK', qs: 12, marks: 24, time: 'Continuous' },
        ],
        rules: [
          'The exam duration is 120 minutes with a single continuous countdown timer.',
          'No Negative Marking: Every correct answer earns +2 marks. Wrong or unanswered questions incur 0 deduction.',
          'You can freely navigate between all 100 questions using the Question Palette at any time.',
          'Full post-exam review with step-by-step solutions and explanations is provided after submission.',
          'Test automatically submits when the 120-minute countdown concludes.',
        ],
      }
    : {
        title: 'JPSC Prelims Paper I — General Studies',
        subtitle: 'Official Combined Civil Services Exam simulation covering complete GS syllabus.',
        totalQuestions: 100,
        durationText: '120 min continuous',
        correctMarks: 2,
        wrongMarks: 0,
        hasNegative: false,
        sections: [
          { name: 'History of India (Ancient, Medieval, Modern)', qs: 15, marks: 30, time: 'Continuous' },
          { name: 'Geography of India (General, Physical, Economic)', qs: 10, marks: 20, time: 'Continuous' },
          { name: 'Indian Polity & Governance', qs: 10, marks: 20, time: 'Continuous' },
          { name: 'Economic & Sustainable Development', qs: 10, marks: 20, time: 'Continuous' },
          { name: 'Science & Technology (General, Agri, ICT)', qs: 15, marks: 30, time: 'Continuous' },
          { name: 'Jharkhand Specific Awareness', qs: 10, marks: 20, time: 'Continuous' },
          { name: 'National & International Current Affairs', qs: 15, marks: 30, time: 'Continuous' },
          { name: 'General Miscellaneous & Human Rights', qs: 15, marks: 30, time: 'Continuous' },
        ],
        rules: [
          'The exam duration is 120 minutes with a single continuous countdown timer.',
          'No Negative Marking: Every correct answer earns +2 marks. Wrong or unanswered questions incur 0 deduction.',
          'You can freely navigate between all 100 questions using the Question Palette at any time.',
          'Use "Mark for Review" to flag doubtful questions for later inspection before final submission.',
          'Test automatically submits when the 120-minute countdown concludes.',
        ],
      };
}
