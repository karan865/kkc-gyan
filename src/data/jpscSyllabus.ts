export type JpscPaperId = 'gs1' | 'gs2';
export type JpscPriority = 'High' | 'Medium' | 'Low';
export type JpscPoolType = 'Fixed' | 'Shared Pool';

export interface JpscSyllabusUnit {
  id: string;
  unitSlug: string;
  topicSlug: string;
  title: string;
  titleHi?: string;
  questions: number;
  marks: number;
  poolType: JpscPoolType;
  chapters: string[];
}

export interface JpscSyllabusSection {
  sectionCode: string;
  title: string;
  titleHi?: string;
  subjectSlug: string;
  questions: number;
  marks: number;
  percentShare: number;
  priority: JpscPriority;
  icon: string;
  accent: 'violet' | 'blue' | 'emerald' | 'amber' | 'rose' | 'teal';
  sharedPoolNote?: string;
  units: JpscSyllabusUnit[];
}

export interface JpscSyllabusPaper {
  id: JpscPaperId;
  paperSlug: 'paper-1' | 'paper-2';
  tabLabel: string;
  shortName: string;
  title: string;
  totalSections: number;
  totalQuestions: number;
  totalMarks: number;
  durationMinutes: number;
  highestWeightageLabel: string;
  defaultSectionCode: string;
  sections: JpscSyllabusSection[];
}

export const JPSC_SYLLABUS_PAPERS: Record<JpscPaperId, JpscSyllabusPaper> = {
  gs1: {
    id: 'gs1',
    paperSlug: 'paper-1',
    tabLabel: 'GS Paper I (General)',
    shortName: 'GS Paper I',
    title: 'General Studies I',
    totalSections: 8,
    totalQuestions: 100,
    totalMarks: 200,
    durationMinutes: 120,
    highestWeightageLabel: 'History / Sci / CA / Misc — 30 M each',
    defaultSectionCode: 'A',
    sections: [
      {
        sectionCode: 'A',
        title: 'History of India',
        titleHi: 'भारत का इतिहास',
        subjectSlug: 'prelims-gs1-history',
        questions: 15,
        marks: 30,
        percentShare: 15,
        priority: 'High',
        icon: '📜',
        accent: 'amber',
        units: [
          {
            id: 'gs1-A-1',
            unitSlug: 'ancient-india',
            topicSlug: 'prelims-gs1-hist-ancient',
            title: 'Ancient India',
            titleHi: 'प्राचीन भारत',
            questions: 5,
            marks: 10,
            poolType: 'Fixed',
            chapters: [
              'Pre-historic age',
              'Indus Valley Civilization',
              'Vedic period',
              'Buddhism & Jainism',
              'Mahajanapadas',
              'Mauryan Empire',
              'Post-Mauryan',
              'Gupta age',
              'Sangam age',
              'Art & Architecture',
            ],
          },
          {
            id: 'gs1-A-2',
            unitSlug: 'medieval-india',
            topicSlug: 'prelims-gs1-hist-medieval',
            title: 'Medieval India',
            titleHi: 'मध्यकालीन भारत',
            questions: 5,
            marks: 10,
            poolType: 'Fixed',
            chapters: [
              'Arab & Turk invasions',
              'Delhi Sultanate',
              'Vijayanagara & Bahmani kingdoms',
              'Bhakti & Sufi movements',
              'Mughal Empire',
              'Maratha Empire',
              'Administration & Culture',
            ],
          },
          {
            id: 'gs1-A-3',
            unitSlug: 'modern-india',
            topicSlug: 'prelims-gs1-hist-modern',
            title: 'Modern India',
            titleHi: 'आधुनिक भारत',
            questions: 5,
            marks: 10,
            poolType: 'Fixed',
            chapters: [
              'Advent of Europeans',
              'British expansion',
              '1857 Revolt',
              'Socio-religious reforms',
              'Tribal & peasant movements',
              'Indian National Movement (1885–1947)',
              'Governor-Generals & Acts',
            ],
          },
        ],
      },
      {
        sectionCode: 'B',
        title: 'Geography of India',
        titleHi: 'भारत का भूगोल',
        subjectSlug: 'prelims-gs1-geography',
        questions: 10,
        marks: 20,
        percentShare: 10,
        priority: 'Medium',
        icon: '🗺️',
        accent: 'blue',
        units: [
          {
            id: 'gs1-B-1',
            unitSlug: 'general-geography',
            topicSlug: 'prelims-gs1-geo-general',
            title: 'General Geography',
            titleHi: 'सामान्य भूगोल',
            questions: 3,
            marks: 6,
            poolType: 'Fixed',
            chapters: ['Location & borders', 'Time zone', 'States & UTs', 'Basic earth concepts', 'Latitudes & longitudes'],
          },
          {
            id: 'gs1-B-2',
            unitSlug: 'physical-geography',
            topicSlug: 'prelims-gs1-geo-physical',
            title: 'Physical Geography',
            titleHi: 'भौतिक भूगोल',
            questions: 3,
            marks: 6,
            poolType: 'Fixed',
            chapters: ['Himalayas', 'Northern plains', 'Peninsular plateau', 'Coastal plains & islands', 'Drainage & rivers', 'Climate & monsoon', 'Soils', 'Natural vegetation'],
          },
          {
            id: 'gs1-B-3',
            unitSlug: 'economic-geography',
            topicSlug: 'prelims-gs1-geo-economic',
            title: 'Economic Geography',
            titleHi: 'आर्थिक भूगोल',
            questions: 2,
            marks: 4,
            poolType: 'Fixed',
            chapters: ['Agriculture & cropping pattern', 'Irrigation', 'Minerals & energy resources', 'Major industries', 'Transport & trade'],
          },
          {
            id: 'gs1-B-4',
            unitSlug: 'social-demographic-geography',
            topicSlug: 'prelims-gs1-geo-social',
            title: 'Social & Demographic Geography',
            titleHi: 'सामाजिक एवं जनसांख्यिकीय भूगोल',
            questions: 2,
            marks: 4,
            poolType: 'Fixed',
            chapters: ['Census data', 'Population growth & density', 'Literacy & sex ratio', 'Tribes of India', 'Migration & urbanization'],
          },
        ],
      },
      {
        sectionCode: 'C',
        title: 'Indian Polity & Governance',
        titleHi: 'भारतीय राजव्यवस्था एवं शासन',
        subjectSlug: 'prelims-gs1-polity',
        questions: 10,
        marks: 20,
        percentShare: 10,
        priority: 'Medium',
        icon: '🏛️',
        accent: 'violet',
        units: [
          {
            id: 'gs1-C-1',
            unitSlug: 'constitution-of-india',
            topicSlug: 'prelims-gs1-pol-const',
            title: 'Constitution of India',
            titleHi: 'भारत का संविधान',
            questions: 4,
            marks: 8,
            poolType: 'Fixed',
            chapters: ['Historical evolution', 'Preamble', 'Fundamental Rights', 'DPSP', 'Fundamental Duties', 'Parliament', 'President & PM', 'Judiciary', 'Centre-State relations', 'Amendments', 'Constitutional bodies'],
          },
          {
            id: 'gs1-C-2',
            unitSlug: 'public-administration',
            topicSlug: 'prelims-gs1-pol-pubad',
            title: 'Public Administration & Good Governance',
            titleHi: 'लोक प्रशासन एवं सुशासन',
            questions: 4,
            marks: 8,
            poolType: 'Fixed',
            chapters: ['Basics of Public Administration', 'Good Governance principles', 'E-governance', 'RTI', 'Citizen Charter', 'Lokpal & Lokayukta', 'Accountability & Ethics'],
          },
          {
            id: 'gs1-C-3',
            unitSlug: 'decentralization',
            topicSlug: 'prelims-gs1-pol-decentralization',
            title: 'Decentralization: Panchayats & Municipalities',
            titleHi: 'विकेंद्रीकरण: पंचायत एवं नगरपालिकाएँ',
            questions: 2,
            marks: 4,
            poolType: 'Fixed',
            chapters: ['73rd & 74th Amendments', 'Panchayati Raj committees', 'Gram Sabha', 'Urban local bodies', 'PESA basics'],
          },
        ],
      },
      {
        sectionCode: 'D',
        title: 'Economic & Sustainable Dev.',
        titleHi: 'आर्थिक एवं सतत विकास',
        subjectSlug: 'prelims-gs1-economy',
        questions: 10,
        marks: 20,
        percentShare: 10,
        priority: 'Medium',
        icon: '📈',
        accent: 'emerald',
        units: [
          {
            id: 'gs1-D-1',
            unitSlug: 'basic-indian-economy',
            topicSlug: 'prelims-gs1-eco-basics',
            title: 'Basic Features of Indian Economy',
            titleHi: 'भारतीय अर्थव्यवस्था की मूल विशेषताएँ',
            questions: 4,
            marks: 8,
            poolType: 'Fixed',
            chapters: ['National Income (GDP/GNP)', 'Sectors of economy', 'Inflation', 'Banking & RBI', 'Monetary & Fiscal Policy', 'Union Budget & Taxation'],
          },
          {
            id: 'gs1-D-2',
            unitSlug: 'sustainable-development',
            topicSlug: 'prelims-gs1-eco-sustainable',
            title: 'Sustainable Dev. & Economic Issues',
            titleHi: 'सतत विकास एवं आर्थिक मुद्दे',
            questions: 4,
            marks: 8,
            poolType: 'Fixed',
            chapters: ['NITI Aayog & Five-Year Plans', 'SDGs', 'Inclusive growth', 'Food security', 'Human Development Index', 'Poverty & inequality'],
          },
          {
            id: 'gs1-D-3',
            unitSlug: 'economic-reforms',
            topicSlug: 'prelims-gs1-eco-reforms',
            title: 'Economic Reforms & Globalization',
            titleHi: 'आर्थिक सुधार एवं वैश्वीकरण',
            questions: 2,
            marks: 4,
            poolType: 'Fixed',
            chapters: ['1991 LPG reforms', 'WTO/IMF/World Bank', 'FDI & Balance of Payments', 'Disinvestment & Privatization', 'GST & policy reforms'],
          },
        ],
      },
      {
        sectionCode: 'E',
        title: 'Science & Technology',
        titleHi: 'विज्ञान एवं प्रौद्योगिकी',
        subjectSlug: 'prelims-gs1-science',
        questions: 15,
        marks: 30,
        percentShare: 15,
        priority: 'High',
        icon: '🔬',
        accent: 'teal',
        units: [
          {
            id: 'gs1-E-1',
            unitSlug: 'general-science',
            topicSlug: 'prelims-gs1-sci-general',
            title: 'General Science',
            titleHi: 'सामान्य विज्ञान',
            questions: 6,
            marks: 12,
            poolType: 'Fixed',
            chapters: [
              'Physics (Mechanics, Light, Sound, Electricity)',
              'Chemistry (Acids/Bases, Metals, Polymers, Daily-life)',
              'Biology (Cell, Human systems, Diseases, Vitamins, Genetics)',
            ],
          },
          {
            id: 'gs1-E-2',
            unitSlug: 'agriculture-tech-development',
            topicSlug: 'prelims-gs1-sci-agri',
            title: 'Agriculture & Tech Development',
            titleHi: 'कृषि एवं तकनीकी विकास',
            questions: 6,
            marks: 12,
            poolType: 'Fixed',
            chapters: ['Green/White/Blue revolutions', 'Crop science', 'Soil health', 'Fertilizers & GM crops', 'Precision farming', 'Drip irrigation', 'ICAR institutes', 'Animal husbandry'],
          },
          {
            id: 'gs1-E-3',
            unitSlug: 'ict',
            topicSlug: 'prelims-gs1-sci-ict',
            title: 'Information & Comm. Tech (ICT)',
            titleHi: 'सूचना एवं संचार प्रौद्योगिकी (ICT)',
            questions: 3,
            marks: 6,
            poolType: 'Fixed',
            chapters: ['Computer basics', 'Internet & networking', 'Cyber security', 'Digital India', 'AI/Cloud/IoT basics', 'Space & telecom basics'],
          },
        ],
      },
      {
        sectionCode: 'F',
        title: 'Jharkhand Specific Questions',
        titleHi: 'झारखंड विशिष्ट प्रश्न',
        subjectSlug: 'prelims-gs1-jharkhand',
        questions: 10,
        marks: 20,
        percentShare: 10,
        priority: 'Medium',
        icon: '🌿',
        accent: 'emerald',
        sharedPoolNote: 'Official syllabus fixes 10 questions (20 marks) across Jharkhand history, society, culture and heritage as a combined shared pool.',
        units: [
          {
            id: 'gs1-F-1',
            unitSlug: 'jharkhand-general-awareness',
            topicSlug: 'prelims-gs1-jh-gk',
            title: 'General Awareness: History, Society, Culture & Heritage',
            titleHi: 'झारखंड का इतिहास, समाज, संस्कृति एवं विरासत',
            questions: 10,
            marks: 20,
            poolType: 'Shared Pool',
            chapters: ['Jharkhand history overview', 'Tribal revolts', 'Folk culture', 'Festivals & fairs', 'Handicrafts', 'Languages', 'Tribes', 'Heritage sites'],
          },
        ],
      },
      {
        sectionCode: 'G',
        title: 'National & Intl. Current Events',
        titleHi: 'राष्ट्रीय एवं अंतर्राष्ट्रीय समसामयिक घटनाएँ',
        subjectSlug: 'prelims-gs1-current',
        questions: 15,
        marks: 30,
        percentShare: 15,
        priority: 'High',
        icon: '📰',
        accent: 'amber',
        sharedPoolNote: '15 questions (30 marks) drawn from national, international, economic, scientific, sports and policy current events.',
        units: [
          {
            id: 'gs1-G-1',
            unitSlug: 'national-intl-current-affairs',
            topicSlug: 'prelims-gs1-cur-latest',
            title: 'National & International Current Affairs',
            titleHi: 'राष्ट्रीय एवं अंतर्राष्ट्रीय करंट अफेयर्स',
            questions: 15,
            marks: 30,
            poolType: 'Shared Pool',
            chapters: ['National news & bills', 'International relations & summits', 'Economy & budget', 'Defence & space', 'Science news', 'Appointments', 'Reports & indices', 'Books & authors'],
          },
        ],
      },
      {
        sectionCode: 'H',
        title: 'Miscellaneous General Questions',
        titleHi: 'विविध सामान्य प्रश्न',
        subjectSlug: 'prelims-gs1-misc',
        questions: 15,
        marks: 30,
        percentShare: 15,
        priority: 'High',
        icon: '🌐',
        accent: 'rose',
        sharedPoolNote: 'Official syllabus lists 8 Miscellaneous areas forming a single combined pool of 15 questions (30 marks); per-topic marks are not fixed individually.',
        units: [
          {
            id: 'gs1-H-1',
            unitSlug: 'miscellaneous-8-topics',
            topicSlug: 'prelims-gs1-misc-hr',
            title: '8 Official Miscellaneous Topics',
            titleHi: '8 आधिकारिक विविध विषय (संयुक्त पूल)',
            questions: 15,
            marks: 30,
            poolType: 'Shared Pool',
            chapters: [
              'Human Rights',
              'Environmental Protection/Biodiversity/Climate Change',
              'Urbanization',
              'Sports',
              'Disaster Management',
              'Poverty & Unemployment',
              'Awards',
              'UN & International Agencies',
            ],
          },
        ],
      },
    ],
  },

  gs2: {
    id: 'gs2',
    paperSlug: 'paper-2',
    tabLabel: 'GS Paper II (Jharkhand)',
    shortName: 'GS Paper II',
    title: 'General Studies II — Jharkhand Specific',
    totalSections: 16,
    totalQuestions: 100,
    totalMarks: 200,
    durationMinutes: 120,
    highestWeightageLabel: 'Bhumi Kanoon — 24 M (12%)',
    defaultSectionCode: 'H',
    sections: [
      {
        sectionCode: 'A',
        title: 'Jharkhand ka Itihas',
        titleHi: 'झारखंड का इतिहास',
        subjectSlug: 'prelims-gs2-history',
        questions: 8,
        marks: 16,
        percentShare: 8,
        priority: 'High',
        icon: '📜',
        accent: 'amber',
        units: [
          { id: 'gs2-A-1', unitSlug: 'munda-shasan', topicSlug: 'prelims-gs2-hist-munda', title: 'Munda Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Munda', 'Pahan', 'Mahto', 'Parha Raja', 'Judicial roles'] },
          { id: 'gs2-A-2', unitSlug: 'nagvanshi-shasan', topicSlug: 'prelims-gs2-hist-nagvanshi', title: 'Nagvanshi Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Phani Mukut Rai', 'Bhuinhar', 'Mahto', 'Manaki', 'Mughal kar (Nazrana)'] },
          { id: 'gs2-A-3', unitSlug: 'padha-panchayat', topicSlug: 'prelims-gs2-hist-parha', title: 'Padha Panchayat Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Oraon tribe system', 'Mahto', 'Pahan', 'Padha Dewan', 'Village clusters'] },
          { id: 'gs2-A-4', unitSlug: 'manjhi-pargana', topicSlug: 'prelims-gs2-hist-manjhi', title: 'Manjhi Pargana Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Santhal tribe system', 'Manjhi', 'Paramanik', 'Jog Manjhi', 'Naike', 'Parganait', 'Bitlaha'] },
          { id: 'gs2-A-5', unitSlug: 'munda-manki', topicSlug: 'prelims-gs2-hist-manki', title: 'Munda-Manki Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Ho tribe system', 'Munda', 'Dakua', 'Manki', 'Wilkinson Rule link'] },
          { id: 'gs2-A-6', unitSlug: 'dhoklo-sohor', topicSlug: 'prelims-gs2-hist-dhoklo', title: 'Dhoklo Sohor Shasan Vyavastha', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Khadia tribe system', 'Dhandia', 'Kartaaha', 'Dhoklo Sohor powers'] },
          { id: 'gs2-A-7', unitSlug: 'jatiya-panchayat', topicSlug: 'prelims-gs2-hist-jatiya', title: 'Jatiya Panchayat Shasan Vyavastha', questions: 2, marks: 4, poolType: 'Fixed', chapters: ['Asur', 'Birhor', 'Korwa', 'Paharia', 'Kharwar', 'Chero', 'Bhumij', 'Mahli', 'Lohra', 'Chik Baraik', 'Kisan', 'Baiga systems'] },
        ],
      },
      {
        sectionCode: 'B',
        title: 'Jharkhand Andolan',
        titleHi: 'झारखंड आंदोलन',
        subjectSlug: 'prelims-gs2-movement',
        questions: 7,
        marks: 14,
        percentShare: 7,
        priority: 'High',
        icon: '✊',
        accent: 'rose',
        units: [
          { id: 'gs2-B-1', unitSlug: 'sadan', topicSlug: 'prelims-gs2-mov-sadan', title: 'Jharkhand ke Sadan', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Origin', 'Non-tribal moolvasi groups', 'Language', 'Society & culture'] },
          { id: 'gs2-B-2', unitSlug: 'adivasi', topicSlug: 'prelims-gs2-mov-tribes', title: 'Jharkhand ke Adivasi', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Scheduled Tribes overview', 'PVTGs', 'Settlement history'] },
          { id: 'gs2-B-3', unitSlug: 'swatantrata-senani', topicSlug: 'prelims-gs2-mov-freedom', title: 'Jharkhand ke Swatantrata Senani', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Tilka Manjhi', 'Sidhu-Kanhu', 'Birsa Munda', 'Nilambar-Pitambar', 'Budhu Bhagat', 'Ganga Narayan', 'Jatra Bhagat', 'Sheikh Bhikhari', 'Thakur Vishwanath Shahdeo', 'Pandey Ganpat Rai'] },
          { id: 'gs2-B-4', unitSlug: 'vibhutiyan', topicSlug: 'prelims-gs2-mov-vibhuti', title: 'Jharkhand ki Vibhutiyan', questions: 2, marks: 4, poolType: 'Fixed', chapters: ['Jaipal Singh Munda', 'Kartik Oraon', 'Albert Ekka', 'Ram Dayal Munda', 'Binod Bihari Mahto', 'Shibu Soren', 'Nirmal Mahto', 'Raghunath Murmu'] },
          { id: 'gs2-B-5', unitSlug: 'andolan-rajya-gathan', topicSlug: 'prelims-gs2-mov-state', title: 'Jharkhand Andolan aur Rajya Gathan', questions: 2, marks: 4, poolType: 'Fixed', chapters: ['Chotanagpur Unnati Samaj', 'Kisan Sabha', 'Adivasi Mahasabha', 'Jharkhand Party', 'JMM', 'AJSU', 'JAAC', 'Bihar Reorganization Act 2000'] },
        ],
      },
      {
        sectionCode: 'C',
        title: 'Jharkhand ki Vishisht Pahchan',
        titleHi: 'झारखंड की विशिष्ट पहचान',
        subjectSlug: 'prelims-gs2-identity',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🪷',
        accent: 'violet',
        units: [
          { id: 'gs2-C-1', unitSlug: 'samajik-sthiti', topicSlug: 'prelims-gs2-id-social', title: 'Samajik Sthiti', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Family structure', 'Akhra', 'Dhumkuria/Gitiora', 'Marriage types', 'Kinship'] },
          { id: 'gs2-C-2', unitSlug: 'sanskritik-sthiti', topicSlug: 'prelims-gs2-id-cultural', title: 'Sanskritik Sthiti', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Clothing & ornaments', 'Food habits', 'Festivals (Sarhul, Karma, Sohrai, Tusu, Manda, Jani Shikar)'] },
          { id: 'gs2-C-3', unitSlug: 'rajnitik-sthiti', topicSlug: 'prelims-gs2-id-political', title: 'Rajnitik Sthiti', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['State assembly', 'Lok Sabha & Rajya Sabha seats', 'Reserved seats', 'Governor & CM structure'] },
          { id: 'gs2-C-4', unitSlug: 'aarthik-sthiti', topicSlug: 'prelims-gs2-id-economic', title: 'Aarthik Sthiti', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Traditional occupation', 'Farming', 'Forest economy', 'Mining impact', 'Haat-bazaar'] },
          { id: 'gs2-C-5', unitSlug: 'dharmik-pahchan', topicSlug: 'prelims-gs2-id-religious', title: 'Dharmik Visheshtayen aur Pahchan', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Sarna dharma', 'Singbonga', 'Sarna sthal', 'Pahan rituals', 'Multi-faith heritage'] },
        ],
      },
      {
        sectionCode: 'D',
        title: 'Lok Sahitya, Kala & Sanskriti',
        titleHi: 'लोक साहित्य, कला एवं संस्कृति',
        subjectSlug: 'prelims-gs2-folk',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🎭',
        accent: 'rose',
        units: [
          { id: 'gs2-D-1', unitSlug: 'lok-sahitya', topicSlug: 'prelims-gs2-folk-literature', title: 'Lok Sahitya', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Folk tales', 'Proverbs', 'Riddles', 'Ballads (tribal & sadani)'] },
          { id: 'gs2-D-2', unitSlug: 'paramparik-kala-nritya', topicSlug: 'prelims-gs2-folk-arts', title: 'Paramparik Kala aur Lok Nritya', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Sohrai & Kohbar', 'Jadopatia', 'Paitkar', 'Dokra', 'Chhau', 'Paika', 'Jhumar', 'Karma', 'Fagua', 'Domkach', 'Natua'] },
          { id: 'gs2-D-3', unitSlug: 'lok-sangeet-vadya', topicSlug: 'prelims-gs2-folk-music', title: 'Lok Sangeet aur Vadya', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Jhumar', 'Domkach', 'Sohrai', 'Udasi', 'Pawas', 'Mandar', 'Dhol', 'Nagara', 'Bansuri', 'Kendra', 'Banam', 'Ektara'] },
          { id: 'gs2-D-4', unitSlug: 'darshaniya-sthal', topicSlug: 'prelims-gs2-folk-tourist', title: 'Darshaniya Sthal', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Waterfalls & hills', 'Isko & Benisagar', 'Forts', 'Baidyanath Dham', 'Parasnath', 'Rajrappa', 'Itkhori'] },
          { id: 'gs2-D-5', unitSlug: 'adivasi-jati-prajati', topicSlug: 'prelims-gs2-folk-tribes', title: 'Adivasi Jati-Prajati aur Visheshtayen', questions: 1, marks: 2, poolType: 'Fixed', chapters: ['Proto-Australoid & Dravidian classification', 'Gotra', 'Major tribe & PVTG traits'] },
        ],
      },
      {
        sectionCode: 'E',
        title: 'Sahitya aur Sahityakar',
        titleHi: 'साहित्य और साहित्यकार',
        subjectSlug: 'prelims-gs2-literature',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '📖',
        accent: 'blue',
        sharedPoolNote: 'All 5 questions (10 marks) draw from a shared pool spanning Jharkhand tribal, regional and Hindi literary traditions.',
        units: [
          {
            id: 'gs2-E-1',
            unitSlug: 'jharkhandi-sahitya',
            topicSlug: 'prelims-gs2-lit-authors',
            title: 'Jharkhandi Sahitya aur Sahityakar',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Santhali', 'Mundari', 'Ho', 'Kurukh', 'Khadia', 'Nagpuri', 'Khortha', 'Kurmali', 'Panchpargania', 'Hindi writers', 'Major books & magazines'],
          },
        ],
      },
      {
        sectionCode: 'F',
        title: 'Pramukh Shikshan Sansthan',
        titleHi: 'प्रमुख शिक्षण संस्थान',
        subjectSlug: 'prelims-gs2-educational',
        questions: 3,
        marks: 6,
        percentShare: 3,
        priority: 'Low',
        icon: '🎓',
        accent: 'blue',
        sharedPoolNote: 'Covers major universities, technical institutes, medical colleges and research centres across Jharkhand as one shared pool of 3 questions (6 marks).',
        units: [
          {
            id: 'gs2-F-1',
            unitSlug: 'shikshan-sansthan',
            topicSlug: 'prelims-gs2-edu-inst',
            title: 'Pramukh Shikshan Sansthan',
            questions: 3,
            marks: 6,
            poolType: 'Shared Pool',
            chapters: ['State universities (RU, VBU, SKMU, Kolhan, NPU, BAU)', 'IIT (ISM) Dhanbad', 'BIT Mesra', 'NIT Jamshedpur', 'IIM Ranchi', 'XLRI', 'RIMS', 'Netarhat School', 'Research institutes'],
          },
        ],
      },
      {
        sectionCode: 'G',
        title: 'Jharkhand ke Khel-Kood',
        titleHi: 'झारखंड के खेल-कूद',
        subjectSlug: 'prelims-gs2-sports',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🏅',
        accent: 'amber',
        sharedPoolNote: 'Official syllabus groups players, stadiums, sports awards and policy into a 5-question (10-mark) pool.',
        units: [
          {
            id: 'gs2-G-1',
            unitSlug: 'khel-kood',
            topicSlug: 'prelims-gs2-sports-jh',
            title: 'Jharkhand ke Khel-Kood',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Major players (Cricket, Hockey, Archery, Athletics)', 'Stadiums (JSCA, Keenan, Birsa Munda)', 'Sports policy', 'Awards', 'Associations'],
          },
        ],
      },
      {
        sectionCode: 'H',
        title: 'Bhumi Sambandhi Kanoon',
        titleHi: 'भूमि संबंधी कानून',
        subjectSlug: 'prelims-gs2-land-laws',
        questions: 12,
        marks: 24,
        percentShare: 12,
        priority: 'High',
        icon: '⚖️',
        accent: 'violet',
        units: [
          {
            id: 'gs2-H-1',
            unitSlug: 'cnt-act-1908',
            topicSlug: 'prelims-gs2-land-cnt',
            title: 'CNT Act, 1908',
            questions: 5,
            marks: 10,
            poolType: 'Fixed',
            chapters: ['Historical background', 'Key definitions', 'Mundari Khuntkattidar', 'Raiyat & Korkar rights', 'Land transfer restrictions', 'Revenue officers & appeals', 'Major amendments'],
          },
          {
            id: 'gs2-H-2',
            unitSlug: 'spt-act-1949',
            topicSlug: 'prelims-gs2-land-spt',
            title: 'SPT Act, 1949',
            questions: 5,
            marks: 10,
            poolType: 'Fixed',
            chapters: ['Santhal Pargana history', 'Pradhan (headman)', 'Raiyat classes', 'Non-transferability', 'Settlement & rent', 'Judicial process', 'Waste land settlement'],
          },
          {
            id: 'gs2-H-3',
            unitSlug: 'anya-rajyaparak-adhiniyam',
            topicSlug: 'prelims-gs2-land-other',
            title: 'Anya Rajyaparak Adhiniyam',
            questions: 2,
            marks: 4,
            poolType: 'Fixed',
            chapters: ['Wilkinson Rule', 'PESA Act', 'Land Reforms & Ceiling', 'Land Acquisition (RFCTLARR)', 'Mutation laws'],
          },
        ],
      },
      {
        sectionCode: 'I',
        title: 'Aarthik Vikas (1947 se) & Bhugol',
        titleHi: '1947 से आर्थिक विकास एवं भूगोल',
        subjectSlug: 'prelims-gs2-econ-dev',
        questions: 10,
        marks: 20,
        percentShare: 10,
        priority: 'High',
        icon: '⛰️',
        accent: 'emerald',
        sharedPoolNote: 'Economic timeline since 1947 and Jharkhand Geography share a single official pool of 10 questions (20 marks).',
        units: [
          {
            id: 'gs2-I-1',
            unitSlug: 'economic-history-geography',
            topicSlug: 'prelims-gs2-econ-dev-geo',
            title: 'Economic History & Geography of Jharkhand',
            questions: 10,
            marks: 20,
            poolType: 'Shared Pool',
            chapters: [
              'Economic timeline since 1947',
              'Physiography (Pat, Plateau, Plains)',
              'Rivers & waterfalls',
              'Dams/DVC',
              'Climate',
              'Soils',
              'Forests',
              'Hills (Parasnath, Rajmahal, Saranda)',
              'Mines & Minerals',
            ],
          },
        ],
      },
      {
        sectionCode: 'J',
        title: 'State Policies (Nitiyan)',
        titleHi: 'राज्य की नीतियाँ',
        subjectSlug: 'prelims-gs2-industrial-policies',
        questions: 6,
        marks: 12,
        percentShare: 6,
        priority: 'Medium',
        icon: '📑',
        accent: 'violet',
        sharedPoolNote: '6 questions (12 marks) drawn as a shared pool across Industrial, Displacement, Rehabilitation and sector policies.',
        units: [
          {
            id: 'gs2-J-1',
            unitSlug: 'industrial-rehabilitation-policies',
            topicSlug: 'prelims-gs2-indpol-policies',
            title: 'Audyogik, Visthapan, Punarvas & Anya Nitiyan',
            questions: 6,
            marks: 12,
            poolType: 'Shared Pool',
            chapters: ['Industrial & Investment policies', 'Rehabilitation & Resettlement Policy (2008)', 'Surrender Policy', 'Textile', 'Food Processing', 'Solar/IT', 'Tourism & Startup policies'],
          },
        ],
      },
      {
        sectionCode: 'K',
        title: 'Pramukh Udyog',
        titleHi: 'प्रमुख उद्योग',
        subjectSlug: 'prelims-gs2-industries',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🏭',
        accent: 'amber',
        sharedPoolNote: '5 questions (10 marks) pooled across iron & steel, heavy engineering, coal companies, copper/aluminium plants and industrial authorities.',
        units: [
          {
            id: 'gs2-K-1',
            unitSlug: 'pramukh-udyog',
            topicSlug: 'prelims-gs2-indus-major',
            title: 'Udyog ka Naam, Sthan aur Vikas',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Iron & Steel (Tata Steel, Bokaro)', 'HEC Ranchi', 'Copper (Ghatshila)', 'Aluminium (Muri)', 'Cement', 'Sindri Fertilizer', 'Coal (CCL, BCCL, ECL)', 'Lac & Tasar silk', 'Industrial Area Authorities'],
          },
        ],
      },
      {
        sectionCode: 'L',
        title: 'Yojnayen aur Up-yojnayen',
        titleHi: 'योजनाएँ और उप-योजनाएँ',
        subjectSlug: 'prelims-gs2-schemes',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🤝',
        accent: 'rose',
        sharedPoolNote: '5 questions (10 marks) across state welfare, agriculture, pension, housing and tribal development schemes.',
        units: [
          {
            id: 'gs2-L-1',
            unitSlug: 'yojnayen',
            topicSlug: 'prelims-gs2-schemes-jh',
            title: 'Pramukh Yojnayen aur Up-yojnayen',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Agriculture', 'Education', 'Health', 'Women & Child', 'Social Security & Pension', 'Employment', 'Tribal welfare', 'Housing schemes'],
          },
        ],
      },
      {
        sectionCode: 'M',
        title: 'Jungle Prabandhan & Wildlife',
        titleHi: 'जंगल प्रबंधन एवं वन्यजीव',
        subjectSlug: 'prelims-gs2-forest',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🌲',
        accent: 'teal',
        sharedPoolNote: '5 questions (10 marks) pooled across forest types, ISFR data, Betla National Park and state sanctuaries.',
        units: [
          {
            id: 'gs2-M-1',
            unitSlug: 'forest-wildlife',
            topicSlug: 'prelims-gs2-forest-mgmt',
            title: 'Van Prabandhan aur Vanya Jeev Sanrakshan',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Forest types & ISFR data', 'Joint Forest Management', 'Betla National Park', 'Palamu Tiger Reserve', '11 Wildlife Sanctuaries', 'Bird sanctuaries', 'Parks & zoos'],
          },
        ],
      },
      {
        sectionCode: 'N',
        title: 'Paryavaran & Jalvayu Parivartan',
        titleHi: 'पर्यावरण एवं जलवायु परिवर्तन',
        subjectSlug: 'prelims-gs2-env',
        questions: 7,
        marks: 14,
        percentShare: 7,
        priority: 'High',
        icon: '🌿',
        accent: 'emerald',
        sharedPoolNote: '7 questions (14 marks) across Jharkhand environment indicators, climate mitigation and renewable energy initiatives.',
        units: [
          {
            id: 'gs2-N-1',
            unitSlug: 'paryavaran-jalvayu',
            topicSlug: 'prelims-gs2-env-facts',
            title: 'Environment Facts, Climate Change, Mitigation & Adaptation',
            questions: 7,
            marks: 14,
            poolType: 'Shared Pool',
            chapters: ['Pollution hotspots', 'Deforestation & mining impact', 'JAPCC action plan', 'Mitigation & adaptation steps', 'Renewable energy initiatives'],
          },
        ],
      },
      {
        sectionCode: 'O',
        title: 'Aapda Prabandhan',
        titleHi: 'आपदा प्रबंधन',
        subjectSlug: 'prelims-gs2-disaster',
        questions: 5,
        marks: 10,
        percentShare: 5,
        priority: 'Medium',
        icon: '🚨',
        accent: 'rose',
        sharedPoolNote: '5 questions (10 marks) covering state hazard profiles and disaster response authorities.',
        units: [
          {
            id: 'gs2-O-1',
            unitSlug: 'aapda-prabandhan',
            topicSlug: 'prelims-gs2-disaster-jh',
            title: 'Jharkhand me Aapda Prabandhan',
            questions: 5,
            marks: 10,
            poolType: 'Shared Pool',
            chapters: ['Drought', 'Lightning', 'Coal mine fire/subsidence', 'Forest fire', 'Flood', 'Elephant conflict', 'JSDMA & DDMA', 'NDRF/SDRF', 'Preparedness & response'],
          },
        ],
      },
      {
        sectionCode: 'P',
        title: 'Vividh Tathya & Current Affairs',
        titleHi: 'विविध तथ्य एवं समसामयिकी',
        subjectSlug: 'prelims-gs2-current',
        questions: 7,
        marks: 14,
        percentShare: 7,
        priority: 'High',
        icon: '📌',
        accent: 'violet',
        sharedPoolNote: '7 questions (14 marks) combining Jharkhand Budget, Economic Survey, GI tags, Census 2011 and recent state developments.',
        units: [
          {
            id: 'gs2-P-1',
            unitSlug: 'vividh-current-affairs',
            topicSlug: 'prelims-gs2-curr-jh',
            title: 'Vividh Tathya aur Current Affairs',
            questions: 7,
            marks: 14,
            poolType: 'Shared Pool',
            chapters: ['Jharkhand Budget & Economic Survey', 'State symbols', 'First in Jharkhand', 'GI tags', 'Census 2011 facts', 'State awards', 'Appointments & recent events'],
          },
        ],
      },
    ],
  },
};

export function getPaperTotals(paper: JpscSyllabusPaper) {
  const sectionQuestions = paper.sections.reduce((acc, s) => acc + s.questions, 0);
  const sectionMarks = paper.sections.reduce((acc, s) => acc + s.marks, 0);
  const unitQuestions = paper.sections.reduce(
    (acc, s) => acc + s.units.reduce((uAcc, u) => uAcc + u.questions, 0),
    0,
  );
  const unitMarks = paper.sections.reduce(
    (acc, s) => acc + s.units.reduce((uAcc, u) => uAcc + u.marks, 0),
    0,
  );
  return { sectionQuestions, sectionMarks, unitQuestions, unitMarks };
}

export const JPSC_JHARKHAND_WEIGHTAGE_SUMMARY = {
  gs1JharkhandQuestions: 10,
  gs2JharkhandQuestions: 100,
  combinedQuestions: 110,
  combinedMarks: 220,
  totalPrelimsQuestions: 200,
  totalPrelimsMarks: 400,
  combinedPercent: 55,
} as const;

export interface JpscTopicDetail {
  paper: JpscSyllabusPaper;
  section: JpscSyllabusSection;
  topicSlug: string;
  title: string;
  titleHi?: string;
  questions: number;
  marks: number;
  poolType: JpscPoolType;
  order: number;
  chapters: string[];
}

const JPSC_MISC_TOPIC_DETAILS: Array<{
  topicSlug: string;
  title: string;
  titleHi: string;
  order: number;
  chapters: string[];
}> = [
  {
    topicSlug: 'prelims-gs1-misc-hr',
    title: 'Human Rights',
    titleHi: 'मानवाधिकार',
    order: 1,
    chapters: ['UDHR basics', 'NHRC & SHRC', 'Constitutional safeguards'],
  },
  {
    topicSlug: 'prelims-gs1-misc-env',
    title: 'Environmental Protection, Biodiversity & Climate Change',
    titleHi: 'पर्यावरण संरक्षण, जैव विविधता एवं जलवायु परिवर्तन',
    order: 2,
    chapters: ['Biodiversity conventions', 'Protected areas', 'Climate treaties'],
  },
  {
    topicSlug: 'prelims-gs1-misc-urban',
    title: 'Urbanization',
    titleHi: 'शहरीकरण',
    order: 3,
    chapters: ['Urban demographics', 'Smart cities & AMRUT', 'Municipal governance'],
  },
  {
    topicSlug: 'prelims-gs1-misc-sports',
    title: 'Sports',
    titleHi: 'खेल',
    order: 4,
    chapters: ['Major tournaments & trophies', 'Olympic & Asian Games', 'Sports awards'],
  },
  {
    topicSlug: 'prelims-gs1-misc-disaster',
    title: 'Disaster Management',
    titleHi: 'आपदा प्रबंधन',
    order: 5,
    chapters: ['NDMA framework', 'Sendai guidelines', 'Natural & industrial hazards'],
  },
  {
    topicSlug: 'prelims-gs1-misc-pov',
    title: 'Poverty & Unemployment',
    titleHi: 'गरीबी एवं बेरोजगारी',
    order: 6,
    chapters: ['Poverty estimation committees', 'Unemployment types', 'Welfare schemes'],
  },
  {
    topicSlug: 'prelims-gs1-misc-awards',
    title: 'Awards',
    titleHi: 'पुरस्कार',
    order: 7,
    chapters: ['Civilian honours', 'Literature & science prizes', 'Gallantry awards'],
  },
  {
    topicSlug: 'prelims-gs1-misc-un',
    title: 'United Nations & International Agencies',
    titleHi: 'संयुक्त राष्ट्र एवं अंतर्राष्ट्रीय एजेंसियाँ',
    order: 8,
    chapters: ['UN organs', 'UNESCO, WHO, ILO', 'IMF, World Bank, ADB & BRICS'],
  },
];

export function getJpscSubjectSyllabus(subjectSlug: string): {
  paper: JpscSyllabusPaper;
  section: JpscSyllabusSection;
} | null {
  for (const paper of [JPSC_SYLLABUS_PAPERS.gs1, JPSC_SYLLABUS_PAPERS.gs2]) {
    const section = paper.sections.find((s) => s.subjectSlug === subjectSlug);
    if (section) return { paper, section };
  }
  return null;
}

export function getJpscTopicSyllabus(topicSlug: string): JpscTopicDetail | null {
  const gs1 = JPSC_SYLLABUS_PAPERS.gs1;
  const miscSection = gs1.sections.find((s) => s.subjectSlug === 'prelims-gs1-misc');
  if (miscSection) {
    const miscItem = JPSC_MISC_TOPIC_DETAILS.find((m) => m.topicSlug === topicSlug);
    if (miscItem) {
      return {
        paper: gs1,
        section: miscSection,
        topicSlug: miscItem.topicSlug,
        title: miscItem.title,
        titleHi: miscItem.titleHi,
        questions: miscSection.questions,
        marks: miscSection.marks,
        poolType: 'Shared Pool',
        order: miscItem.order,
        chapters: miscItem.chapters,
      };
    }
  }

  for (const paper of [JPSC_SYLLABUS_PAPERS.gs1, JPSC_SYLLABUS_PAPERS.gs2]) {
    for (const section of paper.sections) {
      const idx = section.units.findIndex((u) => u.topicSlug === topicSlug);
      if (idx >= 0) {
        const unit = section.units[idx];
        return {
          paper,
          section,
          topicSlug: unit.topicSlug,
          title: unit.title,
          titleHi: unit.titleHi,
          questions: unit.questions,
          marks: unit.marks,
          poolType: unit.poolType,
          order: idx + 1,
          chapters: unit.chapters,
        };
      }
    }
  }
  return null;
}
