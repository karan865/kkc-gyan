import fs from 'node:fs';
import path from 'node:path';

const INPUT_FILE = path.resolve('public/data/questions/prelims-gs1-jharkhand.json');
const OUT_DIR = path.resolve('data-src/jpsc/retag');
const OUT_JSON = path.join(OUT_DIR, 'jharkhand-gk-to-gs2.json');
const OUT_REVIEW = path.join(OUT_DIR, 'REVIEW.md');

/**
 * Ordered keyword rules (English + Hindi) mapping GS1 Jharkhand GK questions
 * to JPSC Prelims Paper 2 (GS2) topic slugs.
 */
const RULES = [
  // Land laws
  { topic: 'prelims-gs2-land-cnt', re: /\b(cnt|chotanagpur tenancy|chota nagpur tenancy|छोटानागपुर काश्तकारी)\b/i },
  { topic: 'prelims-gs2-land-spt', re: /\b(spt|santhal pargana tenancy|संथाल परगना काश्तकारी)\b/i },
  { topic: 'prelims-gs2-land-other', re: /\b(wilkinson|bhuinhari|khuntkatti|munghari|land acquisition|भूमि अधिग्रहण|खूंटकट्टी|भुइंहरी)\b/i },

  // History / traditional governance systems
  { topic: 'prelims-gs2-hist-munda', re: /\b(munda शासन|munda governance|munda administrative|मुंडा शासन)\b/i },
  { topic: 'prelims-gs2-hist-nagvanshi', re: /\b(nagvanshi|nagvansh|phani mukut|नागवंशी|फणि मुकुट)\b/i },
  { topic: 'prelims-gs2-hist-parha', re: /\b(parha|panchayat|oraon governance|पड़हा)\b/i },
  { topic: 'prelims-gs2-hist-manjhi', re: /\b(manjhi|pargana|santhal governance|मांझी|परगना)\b/i },
  { topic: 'prelims-gs2-hist-manki', re: /\b(manki|ho governance|मानकी)\b/i },
  { topic: 'prelims-gs2-hist-dhoklo', re: /\b(dhoklo|sohor|kharia|ढोकलो|सोहोर)\b/i },
  { topic: 'prelims-gs2-hist-jatiya', re: /\b(jatiya panchayat|जातीय पंचायत)\b/i },

  // Movements & statehood
  { topic: 'prelims-gs2-mov-state', re: /\b(15 november 2000|jharkhand party|jharkhand mukti morcha|jmm|statehood|अलग राज्य|झारखंड आंदोलन|15 नवंबर 2000)\b/i },
  { topic: 'prelims-gs2-mov-freedom', re: /\b(birsa|ulgulan|sido|kanhu|hul|tilka manjhi|tana bhagat|kol revolt|santhal rebellion|बिरसा|उलगुलान|सिदो|कान्हू|तिलका मांझी|टाना भगत)\b/i },
  { topic: 'prelims-gs2-mov-vibhuti', re: /\b(jaipal singh|albert ekka|ram dayal munda|शहीद|विभूति)\b/i },
  { topic: 'prelims-gs2-mov-sadan', re: /\b(sadan|सदान)\b/i },

  // Sports & Education & Literature
  { topic: 'prelims-gs2-sports-jh', re: /\b(hockey|archery|cricket|dhoni|deepika kumari|stadium|sports|खेल|हॉकी|तीरंदाजी|धोनी|दीपिका कुमारी)\b/i },
  { topic: 'prelims-gs2-edu-inst', re: /\b(bit mesra|iit|ism dhanbad|xlri|nit jamshedpur|ranchi university|university|college|institute|विश्वविद्यालय|संस्थान)\b/i },
  { topic: 'prelims-gs2-lit-authors', re: /\b(author|writer|novel|poem|book|sahitya|साहित्य|लेखक|पुस्तक|उपन्यास)\b/i },

  // Folk, festivals, tourist places, tribes
  { topic: 'prelims-gs2-folk-arts', re: /\b(chhau|paika|jhumar|domkach|sohrai|kohbar|dance|painting|छऊ|पाइका|झूमर|सोहराय|कोहबर|नृत्य)\b/i },
  { topic: 'prelims-gs2-folk-music', re: /\b(mandar|dhol|nagara|bansuri|music|instrument|मांदर|नगाड़ा|वाद्य)\b/i },
  { topic: 'prelims-gs2-folk-literature', re: /\b(sarhul|karma|tusu|bandna|festival|पर्व|त्योहार|सरहुल|करमा|टुसू)\b/i },
  { topic: 'prelims-gs2-folk-tourist', re: /\b(waterfall|falls|hundru|jonha|dassam|netarhat|baidyanath|deoghar|parasnath|tourist|temple|जलप्रपात|मंदिर|नेतरहाट|देवघर|पारसनाथ)\b/i },
  { topic: 'prelims-gs2-folk-tribes', re: /\b(tribe|tribal|asur|birhor|korwa|paharia|santhal|oraon|munda|ho|जनजाति|आदिवासी)\b/i },

  // Schemes, Industries, Policies, Economy
  { topic: 'prelims-gs2-schemes-jh', re: /\b(yojana|scheme|abua|maiyan|birsa harit|jharkhand.*pension|योजना)\b/i },
  { topic: 'prelims-gs2-indpol-policies', re: /\b(industrial policy|rehabilitation|displacement|विस्थापन|पुनर्वास|औद्योगिक नीति)\b/i },
  { topic: 'prelims-gs2-indus-major', re: /\b(coal|mica|iron ore|uranium|jaduguda|hec|bokaro|tisco|tata steel|jamshedpur|dhanbad|singhbhum|mineral|industry|कोयला|अभ्रक|लौह|यूरेनियम|जादूगोड़ा|बोकारो|उद्योग|खनिज)\b/i },
  { topic: 'prelims-gs2-econ-dev-geo', re: /\b(river|damodar|subarnarekha|koel|barakar|plateau|soil|climate|नदी|दामोदर|स्वर्णरेखा|पठार|जलवायु)\b/i },
  { topic: 'prelims-gs2-econ-dev-history', re: /\b(budget|gdp|economy|agriculture|irrigation|बजट|अर्थव्यवस्था|कृषि|सिंचाई)\b/i },

  // Forest, Environment, Disaster
  { topic: 'prelims-gs2-forest-mgmt', re: /\b(betla|dalma|hazaribagh|palamu|national park|sanctuary|tiger reserve|forest|वन|अभयारण्य|बेतला|दलमा)\b/i },
  { topic: 'prelims-gs2-env-facts', re: /\b(environment|climate change|biodiversity|पर्यावरण|जलवायु परिवर्तन)\b/i },
  { topic: 'prelims-gs2-disaster-jh', re: /\b(disaster|drought|flood|lightning|elephant|आपदा|सूखा|बाढ़)\b/i },

  // Current affairs
  { topic: 'prelims-gs2-curr-jh', re: /\b(2023|2024|2025|2026|current|award|padma|सम्मान|पुरस्कार)\b/i },
];

function classify(q) {
  const hay = `${q.questionText || ''} ${q.questionText_hi || ''}`;
  for (const rule of RULES) {
    if (rule.re.test(hay)) return rule.topic;
  }
  return null;
}

const questions = JSON.parse(fs.readFileSync(INPUT_FILE, 'utf8'));
const mapping = {};
const counts = new Map();
const mappedList = [];
const nullList = [];

for (const q of questions) {
  const topic = classify(q);
  mapping[q._id] = topic;
  const key = topic ?? 'null';
  counts.set(key, (counts.get(key) ?? 0) + 1);
  if (topic) mappedList.push({ id: q._id, topic, text: q.questionText });
  else nullList.push({ id: q._id, text: q.questionText });
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_JSON, JSON.stringify(mapping, null, 2));

// Deterministic 50-sample for owner spot-check
const step = Math.max(1, Math.floor(mappedList.length / 50));
const sample50 = [];
for (let i = 0; i < mappedList.length && sample50.length < 50; i += step) {
  sample50.push(mappedList[i]);
}

const lines = [
  '# Jharkhand GK → GS2 Re-tag Review Report',
  '',
  `Total GS1 Jharkhand questions: **${questions.length}**`,
  `Mapped: **${mappedList.length}** · Unmapped (\`null\`): **${nullList.length}**`,
  '',
  '## Counts per GS2 topic',
  '',
  '| GS2 Topic | Count |',
  '|---|---:|',
  ...Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `| \`${k}\` | ${v} |`),
  '',
  '## 50 Random Mappings for Spot-Check',
  '',
  ...sample50.map((s, i) => `${i + 1}. **\`${s.id}\`** → \`${s.topic}\`: ${s.text.slice(0, 140)}`),
  '',
  `## Unmapped (\`null\`) sample (first 30 of ${nullList.length})`,
  '',
  ...nullList.slice(0, 30).map((n, i) => `${i + 1}. **\`${n.id}\`**: ${n.text.slice(0, 140)}`),
  '',
];

fs.writeFileSync(OUT_REVIEW, lines.join('\n'));
console.log(`Mapped ${mappedList.length}/${questions.length} (${nullList.length} null).`);
console.log(`Wrote ${OUT_JSON} and ${OUT_REVIEW}`);
