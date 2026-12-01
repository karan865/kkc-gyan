export interface JharkhandTopicDef {
  slug: string;
  title: string;
  description: string;
  subjectIds: string[];
}

export const JHARKHAND_TOPICS: JharkhandTopicDef[] = [
  {
    slug: 'history-of-jharkhand',
    title: 'History of Jharkhand & Tribal Governance',
    description: 'Munda, Nagvanshi, Parha, Manjhi, Manki-Munda, Dhoklo Sohor, and Jatiya governance systems.',
    subjectIds: ['prelims-gs2-history'],
  },
  {
    slug: 'jharkhand-movement-and-freedom-fighters',
    title: 'Jharkhand Movement & Freedom Fighters',
    description: 'Birsa Munda Ulgulan, Sido-Kanhu Hul, Tana Bhagat, Tilka Manjhi, and Jharkhand statehood.',
    subjectIds: ['prelims-gs2-mov-tribes', 'prelims-gs2-movement'],
  },
  {
    slug: 'folk-culture-festivals-and-dance',
    title: 'Folk Culture, Festivals, Dance & Tourist Places',
    description: 'Sarhul, Karma, Chhau, Paika, Sohrai, Kohbar, Mandar, and major temples & waterfalls.',
    subjectIds: ['prelims-gs2-folk'],
  },
  {
    slug: 'literature-and-authors',
    title: 'Literature & Authors of Jharkhand',
    description: 'Tribal and regional literature, authors, and notable works.',
    subjectIds: ['prelims-gs2-literature'],
  },
  {
    slug: 'education-institutions',
    title: 'Educational Institutions of Jharkhand',
    description: 'Universities, technical institutes (BIT Mesra, IIT-ISM, XLRI, NIT), and research centres.',
    subjectIds: ['prelims-gs2-educational'],
  },
  {
    slug: 'sports',
    title: 'Sports of Jharkhand',
    description: 'Hockey, archery, cricket, stadiums, and famous sportspersons from Jharkhand.',
    subjectIds: ['prelims-gs2-sports'],
  },
  {
    slug: 'land-laws-cnt-spt',
    title: 'Land Laws (CNT Act 1908 & SPT Act 1949)',
    description: 'Chotanagpur Tenancy Act, Santhal Pargana Tenancy Act, and Wilkinson Rules.',
    subjectIds: ['prelims-gs2-land-laws'],
  },
  {
    slug: 'economy-and-development',
    title: 'Economy, Rivers & Geography of Jharkhand',
    description: 'Rivers, plateaus, soil, agriculture, irrigation, and economic development since 1947.',
    subjectIds: ['prelims-gs2-econ-dev'],
  },
  {
    slug: 'industries-and-minerals',
    title: 'Industries, Mines & Minerals of Jharkhand',
    description: 'Coal, mica, iron ore, uranium (Jaduguda), HEC, Bokaro Steel, Tata Steel, and industrial policies.',
    subjectIds: ['prelims-gs2-industries'],
  },
  {
    slug: 'government-schemes',
    title: 'Jharkhand Government Welfare Schemes',
    description: 'State welfare schemes, pensions, housing, and employment initiatives.',
    subjectIds: ['prelims-gs2-schemes'],
  },
  {
    slug: 'forests-wildlife-and-environment',
    title: 'Forests, Wildlife & Environment',
    description: 'Betla National Park, Dalma, Hazaribagh & Palamu sanctuaries, and climate change.',
    subjectIds: ['prelims-gs2-forest', 'prelims-gs2-env'],
  },
  {
    slug: 'disaster-management',
    title: 'Disaster Management in Jharkhand',
    description: 'Drought, flood, lightning, mining hazards, and state disaster management.',
    subjectIds: ['prelims-gs2-disaster'],
  },
  {
    slug: 'jharkhand-current-affairs',
    title: 'Jharkhand Current Affairs',
    description: 'Recent state awards, appointments, and current events.',
    subjectIds: ['prelims-gs2-current'],
  },
];
