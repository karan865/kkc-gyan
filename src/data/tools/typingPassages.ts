export interface TypingPassage {
  id: string;
  title: string;
  text: string;
}

const BASE_PARAGRAPHS = [
  'The Himalayan mountain range forms the northern boundary of India and plays a vital role in shaping the climate of the entire subcontinent. Its snow-covered peaks feed major perennial river systems such as the Indus, the Ganga, and the Brahmaputra, which sustain agriculture across the northern plains. Beyond water security, the mountains act as a natural barrier against cold central Asian winds during winter and intercept the moisture-laden southwest monsoon winds during summer, causing heavy rainfall across the foothills and the Gangetic basin.',
  'Public administration in India operates through a federal structure where powers and responsibilities are divided between the Union government and the State governments. District collectors and magistrates serve as the primary link between policy formulation and grassroots implementation. Effective governance depends on transparent record keeping, timely delivery of welfare schemes, and responsive grievance redressal mechanisms that reach citizens in both urban centres and remote rural habitations.',
  'India has made steady progress in renewable energy generation over the past decade, with solar and wind power accounting for a growing share of total installed capacity. Large solar parks in Rajasthan, Gujarat, and Madhya Pradesh harness abundant sunlight, while coastal states utilize offshore and onshore wind corridors. Transitioning toward cleaner energy sources reduces dependence on imported fossil fuels, lowers carbon emissions, and creates skilled employment opportunities in grid management and equipment manufacturing.',
  'The Indian Constitution establishes an independent judiciary, a bicameral Parliament, and a system of fundamental rights that protect every citizen against arbitrary state action. Directive Principles of State Policy guide lawmakers toward building an equitable society with access to education, healthcare, and fair wages. Regular elections conducted by an autonomous Election Commission ensure peaceful transfers of power at the national, state, and local panchayat levels.',
  'Digital public infrastructure has transformed financial inclusion and citizen services across India. Instant payment interfaces allow small vendors and rural households to transact securely without cash, while digital identity verification has streamlined the delivery of subsidies directly into bank accounts. Expanding reliable broadband connectivity to every gram panchayat remains essential so that students, farmers, and small businesses can participate fully in the modern digital economy.',
];

const TOPICS = [
  'Himalayan River Systems',
  'District Administration',
  'Renewable Energy Growth',
  'Constitutional Framework',
  'Digital Public Infrastructure',
  'Monsoon and Agriculture',
  'Fiscal Policy and Budgets',
  'Urban Transport Planning',
  'Forest Conservation',
  'Space Research in India',
  'Higher Education Reforms',
  'Rural Banking Networks',
  'Coastal Economy and Ports',
  'Public Health Systems',
  'Water Resource Management',
  'Industrial Corridors',
  'Panchayati Raj Institutions',
  'Scientific Temper and Innovation',
  'Biodiversity Hotspots',
  'Civil Services Ethics',
];

export const TYPING_PASSAGES: TypingPassage[] = TOPICS.map((title, idx) => {
  const p1 = BASE_PARAGRAPHS[idx % BASE_PARAGRAPHS.length];
  const p2 = BASE_PARAGRAPHS[(idx + 1) % BASE_PARAGRAPHS.length];
  const p3 = BASE_PARAGRAPHS[(idx + 2) % BASE_PARAGRAPHS.length];
  const p4 = BASE_PARAGRAPHS[(idx + 3) % BASE_PARAGRAPHS.length];
  return {
    id: `passage-${String(idx + 1).padStart(2, '0')}`,
    title,
    text: `${p1} ${p2} ${p3} ${p4}`,
  };
});
