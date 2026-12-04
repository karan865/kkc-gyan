export interface SubjectSlugEntry {
  urlSlug: string;
  subjectId: string;
  label: string;
  titleLabel: string;
  shortLabel?: string;
}

export const SUBJECT_SLUGS_BY_EXAM: Record<string, SubjectSlugEntry[]> = {
  'ssc-cgl': [
    { urlSlug: 'maths', subjectId: 'quantitative-aptitude', label: 'Quantitative Aptitude (Maths)', titleLabel: 'Maths', shortLabel: 'Maths' },
    { urlSlug: 'reasoning', subjectId: 'reasoning', label: 'General Intelligence & Reasoning', titleLabel: 'Reasoning', shortLabel: 'Reasoning' },
    { urlSlug: 'english', subjectId: 'english', label: 'English Comprehension', titleLabel: 'English', shortLabel: 'English' },
    { urlSlug: 'general-awareness', subjectId: 'general-awareness', label: 'General Awareness', titleLabel: 'GK (General Awareness)', shortLabel: 'GK' },
    { urlSlug: 'tier-2-maths', subjectId: 'ssc-t2-maths', label: 'Mathematical Abilities (Tier 2)', titleLabel: 'Tier 2 Maths', shortLabel: 'Tier 2 Maths' },
  ],
  jpsc: [
    { urlSlug: 'history', subjectId: 'prelims-gs1-history', label: 'History of India', titleLabel: 'History' },
    { urlSlug: 'geography', subjectId: 'prelims-gs1-geography', label: 'Geography of India', titleLabel: 'Geography' },
    { urlSlug: 'polity', subjectId: 'prelims-gs1-polity', label: 'Indian Polity & Governance', titleLabel: 'Polity' },
    { urlSlug: 'economy', subjectId: 'prelims-gs1-economy', label: 'Economy & Sustainable Development', titleLabel: 'Economy' },
    { urlSlug: 'science', subjectId: 'prelims-gs1-science', label: 'Science & Technology', titleLabel: 'Science & Tech' },
    { urlSlug: 'jharkhand-gk', subjectId: 'prelims-gs1-jharkhand', label: 'Jharkhand-Specific Awareness', titleLabel: 'Jharkhand GK' },
    { urlSlug: 'current-affairs', subjectId: 'prelims-gs1-current', label: 'National & International Current Events', titleLabel: 'Current Affairs' },
    { urlSlug: 'general-awareness', subjectId: 'prelims-gs1-misc', label: 'General Awareness (Miscellaneous)', titleLabel: 'General Awareness' },
  ],
};

export function resolveSubjectSlug(examSlug: string, urlSlug: string): SubjectSlugEntry | undefined {
  return SUBJECT_SLUGS_BY_EXAM[examSlug]?.find((e) => e.urlSlug === urlSlug);
}

export function urlSlugForSubjectId(examSlug: string, subjectId: string): string | undefined {
  return SUBJECT_SLUGS_BY_EXAM[examSlug]?.find((e) => e.subjectId === subjectId)?.urlSlug;
}
