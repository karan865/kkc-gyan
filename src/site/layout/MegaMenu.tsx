import * as React from 'react';
import { routes } from '../lib/routes';
import { useExam } from '../../mobile/context/ExamContext';
import { ChevronRight, Clock, Sparkles } from 'lucide-react';

interface MegaMenuProps {
  onClose: () => void;
}

const SSC_SUBJECTS = [
  { name: 'Quantitative Aptitude', slug: 'quantitative-aptitude' },
  { name: 'General Intelligence & Reasoning', slug: 'reasoning' },
  { name: 'English Comprehension', slug: 'english' },
  { name: 'General Awareness', slug: 'general-awareness' },
  { name: 'Mathematical Abilities (Tier 2)', slug: 'ssc-t2-maths' },
];

const JPSC_SUBJECTS = [
  { name: 'History of India (GS-1)', slug: 'prelims-gs1-history' },
  { name: 'Geography of India (GS-1)', slug: 'prelims-gs1-geography' },
  { name: 'Polity & Governance (GS-1)', slug: 'prelims-gs1-polity' },
  { name: 'Jharkhand GK (Paper 1)', slug: 'prelims-gs1-jharkhand' },
  { name: 'Jharkhand Special (Paper 2)', slug: 'prelims-gs2-history' },
];

export function MegaMenu({ onClose }: MegaMenuProps) {
  const { activeExam, availableExams, setActiveExam } = useExam();
  const [hoveredExamSlug, setHoveredExamSlug] = React.useState<string>(activeExam.slug || 'ssc-cgl');

  const isSSC = hoveredExamSlug === 'ssc-cgl';
  const subjects = isSSC ? SSC_SUBJECTS : JPSC_SUBJECTS;
  const currentExam = availableExams.find((e) => e.slug === hoveredExamSlug) || activeExam;

  return (
    <div
      role="menu"
      className="absolute top-full left-0 z-50 mt-1 flex w-[680px] rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[var(--sh-md)] animate-in fade-in-0 zoom-in-95 duration-200"
    >
      {/* Column 1: Exams List */}
      <div className="flex w-[210px] flex-col gap-1 border-r border-[var(--border)] p-2">
        <p className="px-2 py-1 text-sm font-bold tracking-wider text-[var(--text-3)] uppercase">
          Select Exam
        </p>
        {availableExams.map((e) => {
          const isSelected = hoveredExamSlug === e.slug;
          return (
            <button
              key={e.slug}
              type="button"
              onMouseEnter={() => setHoveredExamSlug(e.slug)}
              onClick={() => {
                void setActiveExam(e.slug);
                window.location.href =
                  e.slug === 'jpsc' ? routes.examPage('jpsc', 'practice') : routes.examHub(e.slug);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors duration-150 ${
                isSelected
                  ? 'bg-[var(--brand-50)] text-[var(--brand)]'
                  : 'text-[var(--text)] hover:bg-[var(--surface-2)]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className="grid size-7 place-items-center rounded-lg text-sm"
                  style={{ background: e.bgLight || 'var(--brand-50)' }}
                >
                  {e.icon}
                </span>
                <span>{e.name}</span>
              </span>
              {isSelected && <ChevronRight className="size-4" />}
            </button>
          );
        })}

        <div className="mt-auto border-t border-[var(--border)] pt-2">
          <a
            href="/exams"
            onClick={onClose}
            className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-3)] hover:text-[var(--text)]"
          >
            <Clock className="size-3.5" /> More exams coming soon
          </a>
        </div>
      </div>

      {/* Column 2: Practice by Subject */}
      <div className="flex flex-1 flex-col gap-1 border-r border-[var(--border)] p-3">
        <p className="px-2 py-1 text-sm font-bold tracking-wider text-[var(--text-3)] uppercase">
          Practice by Subject
        </p>
        {subjects.map((sub) => (
          <a
            key={sub.slug}
            href={routes.app.topics({ subjectId: sub.slug, subjectName: sub.name })}
            onClick={onClose}
            className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] transition-colors hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
          >
            {sub.name}
          </a>
        ))}
      </div>

      {/* Column 3: Exam Resources */}
      <div className="flex w-[210px] flex-col gap-1 p-3">
        <p className="px-2 py-1 text-sm font-bold tracking-wider text-[var(--text-3)] uppercase">
          {currentExam.name}
        </p>
        {currentExam.slug === 'jpsc' && (
          <a
            href={`/${currentExam.slug}/practice/`}
            onClick={onClose}
            className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
          >
            Practice &amp; Syllabus
          </a>
        )}
        <a
          href={`/${currentExam.slug}/`}
          onClick={onClose}
          className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
        >
          Exam overview
        </a>
        {currentExam.slug !== 'jpsc' && (
          <a
            href={`/${currentExam.slug}/practice/`}
            onClick={onClose}
            className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
          >
            Syllabus &amp; modules
          </a>
        )}
        <a
          href={routes.app.mocks()}
          onClick={onClose}
          className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
        >
          Full mock tests
        </a>
        <a
          href={routes.app.performance()}
          onClick={onClose}
          className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
        >
          My analytics
        </a>
        <a
          href={routes.app.plan()}
          onClick={onClose}
          className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[var(--text-2)] hover:bg-[var(--brand-50)] hover:text-[var(--brand)]"
        >
          Today&apos;s study plan
        </a>
      </div>
    </div>
  );
}
