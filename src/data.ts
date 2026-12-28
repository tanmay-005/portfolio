// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  firstName: 'TANMAY',
  lastName: 'RANA',
  email: 'tanmayrana2005@gmail.com',
  github: 'https://github.com/tanmay-005',
  // Paste your profile URLs here; empty links are hidden.
  linkedin: 'https://www.linkedin.com/in/tanmay-rana-13a7b4249/',
  leetcode: 'https://leetcode.com/u/Tanmay_2903/',
  resume: '/Tanmay_Rana_Resume.pdf',
  // Optional: put a video of yourself at public/hero.mp4 and set this to '/hero.mp4'
  // to replace the portrait photo in the hero with a looping video.
  heroVideo: '',
}

export const about = {
  intro:
    'I’m Tanmay, a Computer Science & Engineering student at Manipal University Jaipur (AI & ML specialization, class of 2027) who enjoys building things end to end.',
  paragraphs: [
    'My work sits where software engineering meets machine learning. I like owning the whole path: designing the backend and APIs, shaping the data pipeline, training the model, packaging it in Docker, and making sure the final product is fast and reliable enough for people to actually use.',
    'I care about fundamentals like data structures and algorithms, object-oriented design, databases, operating systems and networks, because they are what keep software correct when it grows. Outside the classroom I have competed in the Amazon ML Challenge, run distributed pipelines on Hadoop and Spark, shipped full-stack web apps with Flask and Django, and completed Cisco CCNA courses and NPTEL certifications along the way.',
    'I’m looking for software engineering, ML or data roles, either a 6-month internship or full-time, where I can ship real products alongside a strong team and keep learning fast.',
  ],
  pillars: [
    {
      title: 'Software Engineering',
      text: 'Clean, tested code built on solid DSA and OOP foundations. Python, C++, C and JavaScript.',
    },
    {
      title: 'Backend & Web',
      text: 'REST APIs and full-stack apps with Flask and Django, backed by SQL and NoSQL databases.',
    },
    {
      title: 'Machine Learning',
      text: 'From feature engineering to deep learning with PyTorch, TensorFlow, Scikit-learn and LightGBM.',
    },
    {
      title: 'Data Engineering',
      text: 'Pipelines that handle millions of rows a day on Hadoop, Spark, Hive, Cassandra and MongoDB.',
    },
  ],
  facts: [
    ['Studying', 'B.Tech CSE (AI & ML), MUJ'],
    ['Graduating', '2027'],
    ['Languages', 'Hindi, English'],
    ['Interests', 'AI, NLP, Competitive Programming'],
  ] as [string, string][],
}

export const education = [
  {
    school: 'Manipal University Jaipur',
    detail: 'B.Tech in Computer Science & Engineering (AI & ML Specialization)',
    meta: '7.72 CGPA',
    years: '2023 to 2027',
  },
  {
    school: 'Stepping Stones Sr. Secondary School, Chandigarh',
    detail: 'Class XII (CBSE)',
    meta: '87.8%',
    years: '2023',
  },
  {
    school: 'Delhi Public School, Chandigarh',
    detail: 'Class X (CBSE)',
    meta: '94.6%',
    years: '2021',
  },
]

export const experience = [
  {
    role: 'In-House Intern, Project: Yatra-Go',
    org: 'Department of AI & ML, School of CSE, Manipal University Jaipur',
    period: 'Jun to Jul 2026 · 6 weeks',
    text: 'Built the data pipeline and ranking for Yatra-Go, a travel discovery app for India. You can read more about it in the projects below.',
    certificate: 'internship-muj',
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'SQL', 'JavaScript', 'HTML/CSS'] },
  {
    group: 'Software Engineering',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Testing (pytest)'],
  },
  {
    group: 'Generative AI',
    items: ['LLM Application Development', 'RAG', 'Semantic Search', 'Gemini API', 'Hugging Face Transformers'],
  },
  { group: 'Backend & Web', items: ['FastAPI', 'Flask','Django', 'REST APIs', 'Leaflet', 'HTML/CSS/JS'] },
  {
    group: 'Machine Learning & Deep Learning',
    items: ['Neural Networks', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'LightGBM', 'NumPy', 'Pandas'],
  },
  {
    group: 'Big Data & Databases',
    items: ['Hadoop (HDFS, MapReduce, YARN)', 'Apache Spark (PySpark)', 'Hive', 'Cassandra', 'MongoDB', 'MySQL', 'SQLite', 'Qdrant (vector database)'],
  },
  { group: 'Tools & DevOps', items: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Linux', 'MLOps'] },
]

export type Project = {
  title: string
  subtitle: string
  hook: string
  tags: string[]
  repo: string
  problem: string
  built: string[]
  takeaway: { label: string; text: string }
  highlights: { value: string; label: string }[]
}

export const projects: Project[] = [
  {
    title: 'DocTalkie',
    subtitle: 'RAG-based document Q&A application',
    hook: 'Somewhere in a 90-page report is the one number you need. Just ask, and see exactly where the answer came from.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'Gemini', 'SQLite', 'RAG'],
    repo: 'https://github.com/tanmay-005/pdf-reader-ai-summarizer-voice',
    problem:
      'A simple document chatbot only sees a few matching snippets, so it miscounts tables, misses exact terms and can make up an answer when the file does not contain one.',
    built: [
      'A full-stack RAG app written from scratch, without LangChain, that answers questions across 11 file types, including scanned PDFs, and cites its sources.',
      'Semantic and keyword search combined with a cross-encoder that reranks 30 candidates down to the best 4, raising retrieval on long documents from 76% to 86%.',
      'A router that sends counting and comparison questions to LLM-generated, read-only SQL, raising table accuracy from 65% to 95%.',
      'Streaming answers, Google sign-in, private workspaces and caching that cuts a repeated question from 7.8 s to 0.02 s.',
    ],
    takeaway: {
      label: 'Security challenge',
      text: 'A document can hide instructions meant to hijack the AI. Without protection, 6 of 14 test attacks worked. With the guardrails I added, all 14 were blocked.',
    },
    highlights: [
      { value: '93%', label: 'answer accuracy on a 60-question test' },
      { value: '86%', label: 'retrieval on long documents, up from 76%' },
      { value: '11', label: 'file types supported' },
    ],
  },
  {
    title: 'Business Entity Resolution',
    subtitle: 'Amazon ML Challenge 2026 · Team entry',
    hook: 'Is “Sharma Traders, Jaipur” the same business as “SHARMA TRADING CO.”? Now answer that for millions of records.',
    tags: ['Python', 'LightGBM', 'Fuzzy matching', 'ML at scale'],
    repo: 'https://github.com/tanmay-005/amazon-ml-entity-resolution',
    problem:
      'The same business shows up differently across three data sources, with typos, abbreviations, missing fields and names written in nine different Indian scripts. Comparing every record with every other record is impossible at this scale.',
    built: [
      'A blocking stage with an inverted index and fuzzy re-ranking that shortlists just 12 likely matches per record instead of millions.',
      'Rule-based transliteration that brings 9 Indian scripts into one comparable form.',
      'Around 100 hand-engineered pair features feeding a LightGBM classifier, validated with grouped cross-validation so no business leaks between train and test.',
    ],
    takeaway: {
      label: 'Engineering challenge',
      text: 'The first version ran out of memory under the 30 GB limit. I redesigned it into separate training and inference processes, which made the whole pipeline fit and run end to end.',
    },
    highlights: [
      { value: '0.943', label: 'macro F0.5 on the leaderboard' },
      { value: '12', label: 'candidates kept per record' },
      { value: '9', label: 'Indian scripts handled' },
    ],
  },
  {
    title: 'Wikipedia Attention Radar',
    subtitle: 'Distributed big-data pipeline',
    hook: 'What is the world suddenly curious about? Wikipedia often knows before the headlines do.',
    tags: ['Hadoop', 'Spark', 'Hive', 'Cassandra', 'MongoDB', 'Docker'],
    repo: 'https://github.com/tanmay-005/wiki-attention-radar',
    problem:
      'Wikipedia publishes hourly page views in every language. Across the 14 languages I tracked, that is 57 million rows a day. Real spikes in attention are buried in noise and scattered across many related pages.',
    built: [
      'A Hadoop and Spark cluster in Docker that scans the hourly dumps, detects sudden spikes and groups related pages into more than 14,000 news stories.',
      'Rankings worldwide, per country and per Indian state, with the biggest stories linked to Wikipedia’s own news pages.',
      'A dashboard served from Cassandra and MongoDB, with Hive for analysis on top of the same data.',
    ],
    takeaway: {
      label: 'What I found',
      text: 'Indian stories ranked far higher for Indian readers than they did worldwide, so a regional view surfaces what a global one hides. On the engineering side, Spark beat MapReduce by 2.3× on the same job.',
    },
    highlights: [
      { value: '57M', label: 'rows processed per day' },
      { value: '2.3×', label: 'Spark speed-up over MapReduce' },
      { value: '<12 ms', label: 'median dashboard query' },
    ],
  },
  {
    title: 'Yatra-Go',
    subtitle: 'Full-stack travel discovery app for India',
    hook: 'Every guidebook lists the same ten places. Yatra-Go finds the ones they miss.',
    tags: ['Python', 'Flask', 'SQLite', 'JavaScript', 'Leaflet', 'OpenStreetMap'],
    repo: 'https://github.com/tanmay-005/ai-travel-recommendation-system',
    problem:
      'Most travel apps depend on reviews and user history, so new users and lesser-known towns get nothing useful, and popular spots crowd out everything else.',
    built: [
      'A Flask web app with an interactive Leaflet map that turns any Indian destination into ranked Top Spots, Hidden Gems and Things to Do, with no place repeated across lists.',
      'A scoring engine that rates each place on fame, map detail and distance using only open OpenStreetMap data, with no reviews needed.',
      'A resumable data pipeline that cleans and de-duplicates raw map data into 6,624 places across 98 travel hubs, and fetches live data only when a town has fewer than 5 results.',
    ],
    takeaway: {
      label: 'Result',
      text: 'In a 3-city test, 73% of its Hidden Gems were absent from guidebooks (vs 57% of its Top Spots), and each destination loads in about 12 ms. I built its data pipeline and ranking during my in-house internship.',
    },
    highlights: [
      { value: '73%', label: 'hidden gems guidebooks miss' },
      { value: '6,624', label: 'places across 98 hubs' },
      { value: '12 ms', label: 'per destination' },
    ],
  },
]

export type CertCategory = 'Networking' | 'AI & Data' | 'Programming' | 'Internship'

export type Certificate = {
  title: string
  issuer: string
  date: string
  category: CertCategory
  /** base name of files in src/assets/certificates/ (<file>.jpg preview + <file>.pdf) */
  file?: string
  verify?: string
}

export const certificates: Certificate[] = [
  {
    title: 'In-House Internship: Yatra Go Travel Recommendation System',
    issuer: 'Manipal University Jaipur',
    date: 'Jul 2026',
    category: 'Internship',
    file: 'internship-muj',
  },
  {
    title: 'Deep Learning (12-week course, 70%)',
    issuer: 'NPTEL · IIT Ropar',
    date: 'Jan to Apr 2026',
    category: 'AI & Data',
    file: 'nptel-deep-learning',
  },
  { title: 'MLOps', issuer: '360DigiTMG', date: 'Sep 2026', category: 'AI & Data', file: 'mlops' },
  { title: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy', date: 'Jun 2026', category: 'AI & Data', file: 'intro-modern-ai' },
  {
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    issuer: 'Cisco Networking Academy',
    date: 'Jun 2026',
    category: 'Networking',
    file: 'ccna-ensa',
  },
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Jun 2026',
    category: 'Networking',
    file: 'ccna-srwe',
  },
  { title: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', date: 'Jun 2026', category: 'Networking', file: 'ccna-itn' },
  { title: 'Python Essentials 1', issuer: 'Cisco Networking Academy', date: 'Jun 2026', category: 'Programming', file: 'python-essentials-1' },
  {
    title: 'Django Web Framework',
    issuer: 'Meta · Coursera',
    date: 'Nov 2025',
    category: 'Programming',
    file: 'django-coursera',
    verify: 'https://coursera.org/verify/HHJDNHW27R1L',
  },
  { title: 'Python Essentials 2', issuer: 'Cisco Networking Academy', date: 'Oct 2024', category: 'Programming', file: 'python-essentials-2' },
  {
    title: 'Programming, Data Structures and Algorithms using Python',
    issuer: 'NPTEL · IIT Madras',
    date: 'Jul to Sep 2024',
    category: 'Programming',
    file: 'nptel-dsa-python',
  },
  {
    title: 'Prompt Engineering for Developers (30-hour value-added course)',
    issuer: 'Dept. of AI & ML, Manipal University Jaipur',
    date: '2024',
    category: 'AI & Data',
    file: 'prompt-engineering',
  },
]
