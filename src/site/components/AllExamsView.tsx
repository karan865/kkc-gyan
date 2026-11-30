import * as React from 'react';
import { useExam } from '../../mobile/context/ExamContext';
import { AVAILABLE_EXAMS } from '../../mobile/types/exam';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SiteProviders } from '../providers/SiteProviders';
import { toast } from 'sonner';
import { ArrowRight, Check, ChevronRight, Sparkles } from 'lucide-react';

interface ExamMetaExtra {
  slug: string;
  category: 'ssc' | 'psc';
  stages: string[];
  questionCountText: string;
}

const EXAM_METAS: Record<string, ExamMetaExtra> = {
  'ssc-cgl': {
    slug: 'ssc-cgl',
    category: 'ssc',
    stages: ['Tier 1 – Prelims', 'Tier 2 – Mains'],
    questionCountText: '1,974 questions',
  },
  'jpsc': {
    slug: 'jpsc',
    category: 'psc',
    stages: ['Prelims Paper I', 'Prelims Paper II'],
    questionCountText: '2,594 questions',
  },
};

const COMING_SOON_EXAMS = [
  {
    name: 'SSC CHSL',
    slug: 'ssc-chsl',
    category: 'ssc',
    icon: '📘',
    description: 'Combined Higher Secondary Level (10+2) Examination',
    stages: ['Tier 1', 'Tier 2'],
  },
  {
    name: 'JSSC CGL',
    slug: 'jssc-cgl',
    category: 'psc',
    icon: '📗',
    description: 'Jharkhand General Graduate Level Combined Examination',
    stages: ['Paper 1', 'Paper 2', 'Paper 3'],
  },
  {
    name: 'BPSC Prelims',
    slug: 'bpsc',
    category: 'psc',
    icon: '📙',
    description: 'Bihar Public Service Commission Combined Competitive Exam',
    stages: ['Prelims (CCE)'],
  },
];

function AllExamsInner() {
  const { activeExam, setActiveExam } = useExam();
  const [filter, setFilter] = React.useState<'all' | 'ssc' | 'psc'>('all');

  const handleSelectExam = async (slug: string, name: string) => {
    try {
      await setActiveExam(slug);
      toast.success(`Active exam set to ${name}`);
      setTimeout(() => {
        window.location.href = '/home';
      }, 400);
    } catch {
      toast.error('Failed to change active exam');
    }
  };

  const filteredAvailable = AVAILABLE_EXAMS.filter((exam) => {
    const meta = EXAM_METAS[exam.slug];
    if (filter === 'all') return true;
    return meta?.category === filter;
  });

  const filteredComingSoon = COMING_SOON_EXAMS.filter((exam) => {
    if (filter === 'all') return true;
    return exam.category === filter;
  });

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            filter === 'all'
              ? 'bg-[var(--brand)] text-white shadow-xs'
              : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
          }`}
        >
          All Exams
        </button>
        <button
          onClick={() => setFilter('ssc')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            filter === 'ssc'
              ? 'bg-[var(--brand)] text-white shadow-xs'
              : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
          }`}
        >
          SSC Exams
        </button>
        <button
          onClick={() => setFilter('psc')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            filter === 'psc'
              ? 'bg-[var(--brand)] text-white shadow-xs'
              : 'bg-[var(--surface-2)] text-[var(--text-2)] hover:bg-[var(--surface-3)]'
          }`}
        >
          State PSC Exams
        </button>
        <button
          disabled
          className="px-4 py-2 rounded-full text-xs font-semibold bg-[var(--surface-2)] text-[var(--text-3)] cursor-not-allowed opacity-75"
        >
          Banking <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-slate-200 dark:bg-slate-700">Soon</span>
        </button>
        <button
          disabled
          className="px-4 py-2 rounded-full text-xs font-semibold bg-[var(--surface-2)] text-[var(--text-3)] cursor-not-allowed opacity-75"
        >
          Railways <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-slate-200 dark:bg-slate-700">Soon</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Available Exams */}
        {filteredAvailable.map((exam) => {
          const isActive = activeExam.slug === exam.slug;
          const meta = EXAM_METAS[exam.slug];

          return (
            <div
              key={exam.slug}
              className={`rounded-[24px] border p-6 transition-all duration-200 hover:shadow-[var(--sh-card-hover)] ${
                isActive
                  ? 'border-[var(--brand)] bg-[var(--surface)] shadow-[var(--sh-card)] ring-2 ring-[var(--brand)]/20'
                  : 'border-[var(--border)] bg-[var(--surface)] shadow-[var(--sh-card)] hover:border-[var(--brand-200)]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span
                    className="grid size-14 place-items-center rounded-2xl text-3xl shadow-xs"
                    style={{ background: exam.bgLight || 'var(--brand-50)' }}
                  >
                    {exam.icon}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-[var(--text)]">
                        {exam.name}
                      </h3>
                      {isActive && (
                        <Badge variant="brand" className="text-[11px]">
                          <Check className="mr-1 size-3" /> Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-3)] font-medium mt-0.5">
                      {exam.tagline} • {meta?.questionCountText}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs text-[var(--text-2)] leading-relaxed">
                {exam.description}
              </p>

              {/* Stage chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {meta?.stages.map((stg) => (
                  <span
                    key={stg}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--surface-2)] text-[var(--text-2)] border border-[var(--border)]"
                  >
                    {stg}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  Full Mock Paper Available
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-[var(--border)] flex items-center justify-between gap-3">
                <a href={`/exam/${exam.slug}/`}>
                  <Button variant="outline-brand" size="sm" className="gap-1.5">
                    View syllabus
                    <ArrowRight className="size-3.5" />
                  </Button>
                </a>

                {isActive ? (
                  <Button variant="success" size="sm" disabled className="gap-1.5 opacity-90">
                    <Check className="size-4" />
                    Selected as my exam
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => handleSelectExam(exam.slug, exam.name)}
                    className="gap-1.5 shadow-[var(--sh-green)]"
                  >
                    <Sparkles className="size-3.5" />
                    Choose as my exam
                  </Button>
                )}
              </div>
            </div>
          );
        })}

        {/* Coming Soon Exams */}
        {filteredComingSoon.map((cs) => (
          <div
            key={cs.slug}
            className="rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-6 opacity-75"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="grid size-14 place-items-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-3xl">
                  {cs.icon}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[var(--text)]">
                      {cs.name}
                    </h3>
                    <Badge variant="neutral" className="text-[11px]">
                      Coming soon
                    </Badge>
                  </div>
                  <p className="text-xs text-[var(--text-3)] font-medium mt-0.5">
                    Question bank in preparation
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-[var(--text-3)] leading-relaxed">
              {cs.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {cs.stages.map((stg) => (
                <span
                  key={stg}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-[var(--text-3)]"
                >
                  {stg}
                </span>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border)] flex justify-end">
              <Button size="sm" variant="ghost" disabled className="text-xs text-[var(--text-3)]">
                Not yet available
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AllExamsView() {
  return (
    <SiteProviders>
      <AllExamsInner />
    </SiteProviders>
  );
}
