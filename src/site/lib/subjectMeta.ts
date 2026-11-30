export interface SubjectMeta {
  icon: string;
  badge: string;
  color: string;
  bgLight: string;
  tagline: string;
}

export const SUBJECT_METAS: Record<string, SubjectMeta> = {
  // SSC CGL Tier 1 (Prelims)
  'quantitative-aptitude': {
    icon: '📐',
    badge: 'High Scoring',
    color: '#1d4ed8',
    bgLight: '#eff6ff',
    tagline: 'Arithmetic, Percentage, Profit & Loss, Geometry (25 Qs)',
  },
  'reasoning': {
    icon: '🧠',
    badge: 'Speed & Logic',
    color: '#6d28d9',
    bgLight: '#f5f3ff',
    tagline: 'Analogy, Series, Syllogism & Coding-Decoding (25 Qs)',
  },
  'english': {
    icon: '📖',
    badge: 'Core Verbal',
    color: '#047857',
    bgLight: '#ecfdf5',
    tagline: 'Spotting Errors, Grammar, Vocab & Idioms (25 Qs)',
  },
  'general-awareness': {
    icon: '🌍',
    badge: 'Dynamic & Static',
    color: '#92400e',
    bgLight: '#fffbeb',
    tagline: 'Polity, Modern History, Science & Current Affairs (25 Qs)',
  },

  // SSC CGL Tier 2 (Mains)
  'ssc-t2-maths': {
    icon: '📐',
    badge: 'Tier 2 • Mod 1',
    color: '#1d4ed8',
    bgLight: '#eff6ff',
    tagline: 'Advanced Math, Probability & Statistics (30 Qs • 90 Marks)',
  },
  'ssc-t2-reasoning': {
    icon: '🧠',
    badge: 'Tier 2 • Mod 2',
    color: '#6d28d9',
    bgLight: '#f5f3ff',
    tagline: 'High-Level Logical & Analytical Puzzles (30 Qs • 90 Marks)',
  },
  'ssc-t2-english': {
    icon: '📖',
    badge: 'Tier 2 • Mod 3',
    color: '#047857',
    bgLight: '#ecfdf5',
    tagline: 'Advanced Reading Comprehension & Vocab (45 Qs • 135 Marks)',
  },
  'ssc-t2-ga': {
    icon: '🌍',
    badge: 'Tier 2 • Mod 4',
    color: '#92400e',
    bgLight: '#fffbeb',
    tagline: 'Deep Economy, Polity, Science & Current Affairs (25 Qs • 75 Marks)',
  },
  'ssc-t2-computer': {
    icon: '💻',
    badge: 'Tier 2 • Qualifying',
    color: '#0369a1',
    bgLight: '#e0f2fe',
    tagline: 'Computer Hardware, MS Office & Internet (20 Qs • 60 Marks)',
  },

  // JPSC Prelims — Paper I (General Studies)
  'prelims-gs1-history': {
    icon: '🏛️',
    badge: 'History of India',
    color: '#b45309',
    bgLight: '#fef3c7',
    tagline: 'Ancient, Medieval & Modern Indian History (15 Qs • 30 Marks)',
  },
  'prelims-gs1-geography': {
    icon: '🗺️',
    badge: 'Geography of India',
    color: '#0284c7',
    bgLight: '#e0f2fe',
    tagline: 'General, Physical, Economic & Social Geography (10 Qs • 20 Marks)',
  },
  'prelims-gs1-polity': {
    icon: '⚖️',
    badge: 'Polity & Governance',
    color: '#6366f1',
    bgLight: '#eef2ff',
    tagline: 'Constitution, Public Admin & Panchayati Raj (10 Qs • 20 Marks)',
  },
  'prelims-gs1-economy': {
    icon: '📈',
    badge: 'Economic Dev',
    color: '#059669',
    bgLight: '#ecfdf5',
    tagline: 'Basic Economy, Sustainable Dev & Reforms (10 Qs • 20 Marks)',
  },
  'prelims-gs1-science': {
    icon: '🔬',
    badge: 'Science & Tech',
    color: '#0d9488',
    bgLight: '#f0fdfa',
    tagline: 'General Science, Agriculture Tech & ICT (15 Qs • 30 Marks)',
  },
  'prelims-gs1-jharkhand': {
    icon: '🌲',
    badge: 'Jharkhand GK (P1)',
    color: '#15803d',
    bgLight: '#dcfce7',
    tagline: 'History, Society, Culture, Heritage & Resources (10 Qs • 20 Marks)',
  },
  'prelims-gs1-current': {
    icon: '📰',
    badge: 'Current Affairs',
    color: '#ea580c',
    bgLight: '#ffedd5',
    tagline: 'National, International & Regional Current Events (15 Qs • 30 Marks)',
  },
  'prelims-gs1-misc': {
    icon: '🌐',
    badge: 'Miscellaneous GK',
    color: '#9333ea',
    bgLight: '#faf5ff',
    tagline: 'Human Rights, Environment, Sports, Poverty & Awards (15 Qs • 30 Marks)',
  },

  // JPSC Prelims — Paper II (Jharkhand Special)
  'prelims-gs2-history': {
    icon: '📜',
    badge: 'Jharkhand History',
    color: '#b45309',
    bgLight: '#fef3c7',
    tagline: 'Tribal Governance Systems (8 Qs • 16 Marks)',
  },
  'prelims-gs2-movement': {
    icon: '✊',
    badge: 'Movements & Heroes',
    color: '#be123c',
    bgLight: '#fff1f2',
    tagline: 'Freedom Fighters & State Formation (7 Qs • 14 Marks)',
  },
  'prelims-gs2-land-laws': {
    icon: '⚖️',
    badge: 'Land Laws',
    color: '#4338ca',
    bgLight: '#e0e7ff',
    tagline: 'CNT, SPT & Other State Acts (12 Qs • 24 Marks)',
  },
  'prelims-gs2-industries': {
    icon: '🏭',
    badge: 'Mines & Industries',
    color: '#ca8a04',
    bgLight: '#fefce8',
    tagline: 'Location and Industrial Development (5 Qs • 10 Marks)',
  },
  'prelims-gs2-schemes': {
    icon: '🤝',
    badge: 'Welfare Schemes',
    color: '#be185d',
    bgLight: '#fdf2f8',
    tagline: 'Important Schemes and Sub-schemes (5 Qs • 10 Marks)',
  },
  'prelims-gs2-env': {
    icon: '🌿',
    badge: 'Environment & Forests',
    color: '#0f766e',
    bgLight: '#ccfbf1',
    tagline: 'Forest Management & Wildlife Conservation (7 Qs • 14 Marks)',
  },
  'prelims-gs2-culture-sports': {
    icon: '🎭',
    badge: 'Culture & Sports',
    color: '#c026d3',
    bgLight: '#fae8ff',
    tagline: 'Folk Dance, Festivals, Instruments, Sports & Stadiums (6 Qs • 12 Marks)',
  },

  // JPSC Mains
  'jpsc-m-hindi-english': {
    icon: '✍️',
    badge: 'Mains Paper I',
    color: '#6366f1',
    bgLight: '#eef2ff',
    tagline: 'General Hindi & General English Qualifying Paper (100 Marks)',
  },
  'jpsc-m-language-literature': {
    icon: '📖',
    badge: 'Mains Paper II',
    color: '#8b5cf6',
    bgLight: '#f5f3ff',
    tagline: 'Tribal & Regional Language Literature Paper (150 Marks)',
  },
  'jpsc-m-social-sciences': {
    icon: '🏛️',
    badge: 'Mains Paper III',
    color: '#b45309',
    bgLight: '#fef3c7',
    tagline: 'Social Sciences: History & Geography with Jharkhand focus (200 Marks)',
  },
  'jpsc-m-constitution-polity': {
    icon: '⚖️',
    badge: 'Mains Paper IV',
    color: '#2563eb',
    bgLight: '#eff6ff',
    tagline: 'Constitution, Public Administration & Good Governance (200 Marks)',
  },
  'jpsc-m-economy-dev': {
    icon: '📊',
    badge: 'Mains Paper V',
    color: '#059669',
    bgLight: '#ecfdf5',
    tagline: 'Indian Economy, Globalization & Sustainable Development (200 Marks)',
  },
  'jpsc-m-science-tech': {
    icon: '🧪',
    badge: 'Mains Paper VI',
    color: '#0d9488',
    bgLight: '#f0fdfa',
    tagline: 'General Science, Environment & Technology Development (200 Marks)',
  },
};

export const getDefaultMeta = (examName: string = 'Exam'): SubjectMeta => ({
  icon: '📚',
  badge: 'Core Subject',
  color: '#2563eb',
  bgLight: '#eff6ff',
  tagline: `Essential syllabus module aligned with latest ${examName} pattern`,
});

export const PAPER_GROUP_COLORS: { color: string; bgLight: string; bgTint: string }[] = [
  { color: '#065f46', bgLight: '#ecfdf5', bgTint: '#05966918' },
  { color: '#5b21b6', bgLight: '#f5f3ff', bgTint: '#7c3aed18' },
  { color: '#0369a1', bgLight: '#e0f2fe', bgTint: '#0284c718' },
  { color: '#ea580c', bgLight: '#fff7ed', bgTint: '#ea580c18' },
  { color: '#be123c', bgLight: '#fff1f2', bgTint: '#be123c18' },
  { color: '#0d9488', bgLight: '#f0fdfa', bgTint: '#0d948818' },
  { color: '#ca8a04', bgLight: '#fefce8', bgTint: '#ca8a0418' },
  { color: '#9333ea', bgLight: '#faf5ff', bgTint: '#9333ea18' },
];
