export interface SubjectSlugEntry {
  urlSlug: string;
  subjectId: string;
  label: string;
}

export const SUBJECT_SLUGS_BY_EXAM: Record<string, SubjectSlugEntry[]> = {
  'ssc-cgl': [
    { urlSlug: 'maths', subjectId: 'quantitative-aptitude', label: 'Quantitative Aptitude (Maths)' },
    { urlSlug: 'reasoning', subjectId: 'reasoning', label: 'General Intelligence & Reasoning' },
    { urlSlug: 'english', subjectId: 'english', label: 'English Comprehension' },
    { urlSlug: 'general-awareness', subjectId: 'general-awareness', label: 'General Awareness' },
    { urlSlug: 'tier-2-maths', subjectId: 'ssc-t2-maths', label: 'Mathematical Abilities (Tier 2)' },
  ],
  jpsc: [
    { urlSlug: 'history', subjectId: 'prelims-gs1-history', label: 'History of India' },
    { urlSlug: 'geography', subjectId: 'prelims-gs1-geography', label: 'Geography of India' },
    { urlSlug: 'polity', subjectId: 'prelims-gs1-polity', label: 'Indian Polity & Governance' },
    { urlSlug: 'economy', subjectId: 'prelims-gs1-economy', label: 'Economy & Sustainable Development' },
    { urlSlug: 'science', subjectId: 'prelims-gs1-science', label: 'Science & Technology' },
    { urlSlug: 'jharkhand-gk', subjectId: 'prelims-gs1-jharkhand', label: 'Jharkhand-Specific Awareness' },
    { urlSlug: 'current-affairs', subjectId: 'prelims-gs1-current', label: 'National & International Current Events' },
    { urlSlug: 'general-awareness', subjectId: 'prelims-gs1-misc', label: 'General Awareness (Miscellaneous)' },
  ],
};

export function resolveSubjectSlug(examSlug: string, urlSlug: string): SubjectSlugEntry | undefined {
  return SUBJECT_SLUGS_BY_EXAM[examSlug]?.find((e) => e.urlSlug === urlSlug);
}

export function urlSlugForSubjectId(examSlug: string, subjectId: string): string | undefined {
  return SUBJECT_SLUGS_BY_EXAM[examSlug]?.find((e) => e.subjectId === subjectId)?.urlSlug;
}
