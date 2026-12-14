/**
 * Central portfolio data — Dishmi Dahara Gajanayaka.
 * Strictly sourced from Dishmi's verified LinkedIn profile, GitHub repositories, uploaded certificates, and CV.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Dishmi Dahara Gajanayaka',
  displayName: 'Dishmi Dahara',
  firstName: 'DISHMI',
  initials: 'DD',
  seriesTag: 'THE PORTFOLIO',
  originalLabel: 'DISHMI - PORTFOLIO',
  originalSublabel: 'A COLLECTION OF MY WORK',
  role: 'Quality Assurance & Software Development Intern at CEYPETCO',
  tagline: ['QA & Software Dev Intern @ CEYPETCO', 'SLIATE IT Undergraduate', 'MERN • Java Spring Boot • AI'],
  intro:
    'IT Undergraduate at SLIATE and Quality Assurance & Software Development Intern at CEYPETCO, passionate about Software Quality Assurance, Full-Stack Web Development (MERN stack, Java Spring Boot & SQL), and AI-driven solutions.',
  aboutLong:
    'I have hands-on experience developing full-stack applications using Java Spring Boot, the MERN stack (MongoDB, Express.js, React, and Node.js), Socket.IO, MySQL, and AI integrations — alongside contributing to the official website of Ceylon Petroleum Corporation (CEYPETCO) as part of the Quality Assurance team.',
  location: 'Colombo, Western Province, Sri Lanka',
  email: 'daharagajanayaka@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dishmidaharagajanayaka/',
    github: 'https://github.com/DishmiDahara',
    facebook: 'https://www.facebook.com/profile.php?id=61578959071878',
    instagram: 'https://www.instagram.com/_.pi.gg.yy._/',
    tiktok: 'https://www.tiktok.com/@_.pi.gg.yy._',
  },
  resumePdf: '/cv.pdf',
  resumeFilename: 'Dishmi_Dahara_CV.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Dishmi Dahara Gajanayaka',
  },
  interests: [
    'Software Quality Assurance & Testing',
    'Full-Stack Web Development (MERN & Java Spring Boot)',
    'Database Management & SQL',
    'AI & Emerging Technologies',
    'API Security & Cloud Computing',
  ],
};

export const education = [
  {
    school: 'Sri Lanka Institute of Advanced Technological Education (SLIATE)',
    shortSchool: 'SLIATE',
    place: 'Sri Lanka',
    degree: 'Information Technology (HNDIT)',
    period: '2026 – Present',
    score: 'IT Undergraduate',
  },
  {
    school: "Badulla Vishaka Girls' High School",
    shortSchool: "Badulla Vishaka Girls' High School",
    place: 'Badulla, Sri Lanka',
    degree: 'G.C.E. Ordinary Level (O/L) & G.C.E. Advanced Level (A/L) — Technology Stream',
    period: 'Secondary Education',
    score: 'Technology Stream',
  },
  {
    school: 'Britishway English Academy Sri Lanka',
    shortSchool: 'Britishway English Academy',
    place: 'Sri Lanka',
    degree: 'English',
    period: 'Mar 2023 – May 2023',
    score: 'Certificate Course',
  },
];

export const experience = [
  {
    company: 'CEYPETCO (Ceylon Petroleum Corporation)',
    role: 'Quality Assurance & Software Development Intern',
    place: 'Colombo, Western Province, Sri Lanka · On-site',
    period: 'Sep 2026 – Present',
    points: [
      'Contributed to the official website development project of Ceylon Petroleum Corporation (ceypetco.gov.lk) as part of the Quality Assurance team.',
      'Applied software quality assurance and testing practices on a live national corporate platform alongside software engineering and cybersecurity teammates.',
      'Strengthened practical experience in corporate QA workflows, software development, and cross-functional teamwork.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  liveUrl?: string;
  image?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'ceypetco-web',
    title: 'CEYPETCO Official Website',
    year: '2026',
    genre: 'Corporate • Quality Assurance • Web',
    logline:
      'Contributed as part of the Quality Assurance team for the official website development project of Ceylon Petroleum Corporation (ceypetco.gov.lk).',
    stack: ['Quality Assurance', 'Software Testing', 'Web Verification', 'Team Collaboration'],
    build: [
      'Served on the Quality Assurance team for the official digital platform of Ceylon Petroleum Corporation (CEYPETCO), Sri Lanka’s national petroleum corporation.',
      'Collaborated closely with software engineering and cybersecurity team members to verify website quality, usability, and reliability.',
    ],
    features: [
      'Quality Assurance testing across the corporate web platform',
      'Cross-functional collaboration with Software Engineering & Cybersecurity',
      'End-to-end verification of user journeys and public pages',
      'Live corporate website at ceypetco.gov.lk',
    ],
    metrics: [
      { value: 'QA Team', label: 'Quality Assurance contributor' },
      { value: 'CEYPETCO', label: 'Ceylon Petroleum Corp.' },
      { value: 'On-Site', label: 'Colombo, Sri Lanka' },
      { value: 'Live', label: 'ceypetco.gov.lk' },
    ],
    liveUrl: 'https://ceypetco.gov.lk/',
    image: '/projects/ceypetco-web.webp',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'vadu-maduwa',
    title: 'Vadu Maduwa (වඩු මඩුව)',
    year: '2026',
    genre: 'E-Commerce • Java Spring Boot • MySQL',
    logline:
      'Full-stack Carpentry Workshop Management System & E-Commerce Web Portal built with React.js, Java Spring Boot REST API, and MySQL — featuring trilingual EN/SI/TA support.',
    stack: ['React.js', 'Java Spring Boot', 'Spring Security', 'MySQL', 'JWT', 'Tailwind CSS'],
    build: [
      'Built a trilingual (English, සිංහල, தமிழ்) customer web portal featuring filterable timber furniture catalogs, carpentry services, project gallery, and online quote requests.',
      'Engineered a Spring Boot REST API with Spring Security, Spring Data JPA, and JWT authentication powering an Admin Command Center, automated quotation builder, and billing ledger.',
    ],
    features: [
      'Trilingual support (English / සිංහල / தமிழ்)',
      'Filterable furniture catalog & online quote requests',
      'Admin Command Center with KPIs & inquiry workflow (NEW → COMPLETED)',
      'Automated material/labor quotation & PDF/invoice conversion',
      'Billing & payment receipt tracker (Cash, Bank, Cheque, Card)',
    ],
    metrics: [
      { value: 'EN|SI|TA', label: 'trilingual customer portal' },
      { value: 'Spring', label: 'Java Spring Boot + JPA' },
      { value: 'MySQL', label: 'relational database' },
      { value: 'Live', label: 'vadumaduwa.vercel.app' },
    ],
    github: 'https://github.com/DishmiDahara/Vadu-Maduwa-Carpentry-System',
    liveUrl: 'https://vadumaduwa.vercel.app',
    image: '/projects/vadu-maduwa.webp',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
  },
  {
    id: 'mindspace',
    title: 'MindSpace',
    year: '2026',
    genre: 'MERN • Socket.IO • Gemini AI',
    logline:
      'Full-stack Student Mental Health & Wellness Platform combining AI facial emotion scanning, anonymous Socket.IO peer support, counseling appointments, and an AI companion.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.IO', 'Gemini AI'],
    build: [
      'Engineered a full-stack student wellbeing platform using React, Node.js, Express, MongoDB Atlas, and Socket.IO for anonymous peer matchmaking and live counselor chat.',
      'Integrated real-time facial emotion & sentiment analysis alongside Aura — a trilingual (English, Sinhala, Singlish) conversational wellbeing companion powered by Gemini 2.0 Flash.',
    ],
    features: [
      'Real-time AI facial camera emotion & sentiment analyzer',
      'Anonymous peer support matchmaking via Socket.IO',
      'Private counseling appointment booking & live advisor chat',
      'Mood & lifestyle tracker + counselor/admin monitoring portal',
      'Trilingual AI companion (English, Sinhala & Singlish)',
    ],
    metrics: [
      { value: 'MERN', label: 'MongoDB · Express · React · Node' },
      { value: 'Socket.IO', label: 'real-time peer & advisor chat' },
      { value: 'Gemini AI', label: 'trilingual companion Aura' },
      { value: 'Live', label: 'Vercel deployed' },
    ],
    github: 'https://github.com/DishmiDahara/student-mental-health-system',
    liveUrl: 'https://student-mental-health-system-one.vercel.app',
    image: '/projects/mindspace.webp',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'qa-management-suite',
    title: 'QA Management Suite',
    year: '2026',
    genre: 'Software QA • STLC • Defect Tracking',
    logline:
      'Web-based Software Testing and Defect Management System supporting the complete STLC — from requirements & test execution to defect lifecycle and RTM reporting.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Postman', 'Selenium'],
    build: [
      'Architected a three-tier client-server QA platform in React, Node.js, Express, and MongoDB supporting System Admin, QA Engineer, and Developer roles.',
      'Implemented interactive test execution (Pass / Fail / Blocked), one-click pre-filled defect filing, full defect status workflow (New → Closed), and Requirement Traceability Matrix (RTM) reporting.',
    ],
    features: [
      'Role-based workspaces (System Admin, QA Engineer, Developer)',
      'Requirement management & module-organized test case designer',
      'Interactive test execution runner (Pass, Fail, Blocked)',
      'One-click defect generation & lifecycle tracking (New → Closed)',
      'Requirement Traceability Matrix (RTM) reporting',
    ],
    metrics: [
      { value: '3 Roles', label: 'Admin · QA · Developer' },
      { value: 'STLC', label: 'requirements to RTM closure' },
      { value: 'MERN', label: 'three-tier architecture' },
      { value: 'GitHub', label: 'public repository' },
    ],
    github: 'https://github.com/DishmiDahara/-QA-management-suite',
    image: '/projects/qa-management-suite.webp',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'portfolio-series',
    title: 'Dishmi — The Portfolio',
    year: '2026',
    genre: 'Frontend • TypeScript • Framer Motion',
    logline:
      'Streaming-inspired developer and QA portfolio built with React, TypeScript, Tailwind CSS v4, Framer Motion, and Lenis smooth scrolling.',
    stack: ['React', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lenis', 'Vite'],
    build: [
      'Engineered an interactive portfolio featuring an animated opening sequence, four audience-tailored viewer profiles (Dishmi, Recruiter, Developer, QA Lead), and scroll-choreographed sections.',
      'Integrated a live QA Methodology Lab (STLC, BVA/EP, test case explorer, defect report), an interactive certificate lightbox for 9 verified credentials, and an inline CV PDF modal.',
    ],
    features: [
      'Opening title sequence & dynamic viewer profile reordering',
      'Scroll-pinned Projects showcase & shared-element project modals',
      'Interactive QA Methodology Lab & certificate lightbox viewer',
      'Code-split CV PDF viewer & responsive mobile experience',
    ],
    metrics: [
      { value: '4 Profiles', label: 'Dishmi · Recruiter · Dev · QA' },
      { value: 'React + TS', label: 'strict TypeScript & Vite' },
      { value: 'Motion', label: 'Framer Motion + Lenis' },
      { value: '9 Certs', label: 'verified credential viewer' },
    ],
    github: 'https://github.com/DishmiDahara/Portfolio',
    liveUrl: 'https://dishmi.vercel.app',
    image: '/projects/portfolio-series.webp',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ceypetco-qa',
    title: 'CEYPETCO QA',
    org: 'ceypetco.gov.lk',
    detail: 'Contributed to the Quality Assurance team for the official website of Ceylon Petroleum Corporation in Colombo.',
    laurel: 'Live Production',
    link: 'https://ceypetco.gov.lk/',
  },
  {
    id: 'apisec',
    title: 'API Security',
    org: 'APIsec University',
    detail: "Completed API Security Fundamentals '25 (Credly verified) covering API security, cybersecurity, and web app security.",
    laurel: 'May 2025',
    link: 'https://www.credly.com/badges/1e97912c-a6ad-4cad-a3f2-c1953b1686a9',
  },
  {
    id: 'cert-suite',
    title: '9 Credentials',
    org: 'Cisco · Microsoft · UoM',
    detail: 'Verified certificates across Python, Front-End Web Dev, Web Design, Cloud Infrastructure, AI Ethics, and Project Management.',
    laurel: 'Certified Learning',
  },
  {
    id: 'github-live',
    title: 'Live Apps',
    org: 'GitHub & Vercel',
    detail: 'Publicly shipped Vadu Maduwa (Java Spring Boot + React), MindSpace (MERN + AI), and QA Management Suite.',
    laurel: 'Open Source',
    link: 'https://github.com/DishmiDahara',
  },
  {
    id: 'sliate',
    title: 'SLIATE IT',
    org: 'Information Technology',
    detail: 'IT undergraduate at Sri Lanka Institute of Advanced Technological Education (SLIATE), building strong CS and QA foundations.',
    laurel: '2026 – Present',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  date: string;
  image: string;
  skills: string[];
  link?: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'APIsec University',
    name: "API Security Fundamentals '25 (2 hours)",
    date: 'May 01, 2025',
    image: '/certs/apisec-api-security.jpg',
    skills: ['API Security', 'Cybersecurity', 'Web Application Security'],
    link: 'https://www.credly.com/badges/1e97912c-a6ad-4cad-a3f2-c1953b1686a9',
  },
  {
    issuer: 'Cisco Networking Academy',
    name: 'Python Essentials 1',
    date: 'Apr 27, 2025',
    image: '/certs/cisco-python-essentials-1.jpg',
    skills: ['Python', 'Programming Fundamentals'],
  },
  {
    issuer: 'Microsoft',
    name: 'Introduction to Cloud Infrastructure: Describe cloud concepts',
    date: 'May 01, 2025',
    image: '/certs/microsoft-cloud-infrastructure.png',
    skills: ['Cloud Computing', 'Microsoft Azure', 'Cloud Infrastructure'],
  },
  {
    issuer: 'University of Moratuwa (CODL)',
    name: 'Front-End Web Development',
    date: 'CODL E-Certificate',
    image: '/certs/uom-frontend-web-dev.png',
    skills: ['Front-End Development', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    issuer: 'University of Moratuwa (CODL)',
    name: 'Web Design for Beginners',
    date: 'CODL E-Certificate',
    image: '/certs/uom-web-design.png',
    skills: ['Web Design', 'HTML', 'CSS'],
  },
  {
    issuer: 'University of Moratuwa (CODL)',
    name: 'Python for Beginners',
    date: 'Jul 12, 2025',
    image: '/certs/uom-python-beginners.png',
    skills: ['Python', 'Programming'],
  },
  {
    issuer: 'Kaggle',
    name: 'Intro to AI Ethics',
    date: 'Certificate of Completion',
    image: '/certs/kaggle-intro-ai-ethics.png',
    skills: ['AI Ethics', 'Artificial Intelligence', 'Data Science'],
  },
  {
    issuer: '10Pearls University',
    name: 'Cloud Computing Basics',
    date: 'Aug 27, 2026',
    image: '/certs/10pearls-cloud-computing-basics.png',
    skills: ['Cloud Computing'],
  },
  {
    issuer: 'MindLuster',
    name: 'Effective Project Management',
    date: 'Jul 19, 2025',
    image: '/certs/mindluster-project-management.png',
    skills: ['Project Management'],
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'qa',
    title: 'Quality Assurance',
    subtitle: 'Corporate QA & STLC test tooling',
    skills: [
      { name: 'Quality Assurance Testing', mono: 'QA', note: 'CEYPETCO' },
      { name: 'STLC & RTM', mono: 'ST', note: 'QA Suite' },
      { name: 'Defect Lifecycle', mono: 'Bg' },
      { name: 'Postman', mono: 'Pm' },
      { name: 'Selenium', mono: 'Se' },
      { name: 'Boundary Value Analysis', mono: 'Bv' },
    ],
  },
  {
    id: 'security-cloud',
    title: 'API Security & Cloud',
    subtitle: 'Certified fundamentals & auth',
    skills: [
      { name: 'API Security', mono: 'As', note: 'APIsec' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'Spring Security', mono: 'Ss' },
      { name: 'Microsoft Azure Concepts', mono: 'Az' },
      { name: 'Cloud Computing', mono: 'Cl' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Web',
    subtitle: 'React SPAs & UoM CODL certified',
    skills: [
      { name: 'React.js', mono: 'Re', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'HTML5 & CSS3', mono: 'Ht' },
      { name: 'Web Design', mono: 'Wd' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Languages',
    subtitle: 'Java Spring Boot, Node.js & Python',
    skills: [
      { name: 'Java & Spring Boot', mono: 'Jv', note: 'Vadu Maduwa' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Python', mono: 'Py', note: 'Cisco' },
      { name: 'Socket.IO', mono: 'So' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    skills: [
      { name: 'MySQL', mono: 'My', note: 'Vadu Maduwa' },
      { name: 'MongoDB Atlas', mono: 'Mg', note: 'MERN' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'Spring Data JPA', mono: 'Jp' },
    ],
  },
  {
    id: 'emerging',
    title: 'AI & Delivery',
    subtitle: 'Applied AI & engineering workflow',
    skills: [
      { name: 'Google Gemini AI', mono: 'Gm', note: 'MindSpace' },
      { name: 'AI Ethics', mono: 'Ai' },
      { name: 'Project Management', mono: 'Pj' },
      { name: 'Git & GitHub', mono: 'Gt' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'Quality Assurance Testing': ['CEYPETCO Official Website QA Team'],
  'STLC & RTM': ['QA Management Suite (GitHub)'],
  'Defect Lifecycle': ['QA Management Suite (GitHub)'],
  Postman: ['QA Management Suite (GitHub)'],
  Selenium: ['QA Management Suite (GitHub)'],
  'API Security': ["APIsec University — API Security Fundamentals '25"],
  'JWT Authentication': ['Vadu Maduwa', 'QA Management Suite'],
  'Spring Security': ['Vadu Maduwa Carpentry System (GitHub)'],
  'Microsoft Azure Concepts': ['Microsoft — Introduction to Cloud Infrastructure'],
  'Cloud Computing': ['Microsoft', '10Pearls University — Cloud Computing Basics'],
  'React.js': ['Vadu Maduwa', 'MindSpace', 'QA Management Suite'],
  JavaScript: ['All 3 GitHub Repositories', 'University of Moratuwa Front-End'],
  'Tailwind CSS': ['Vadu Maduwa Carpentry System'],
  'HTML5 & CSS3': ['University of Moratuwa — Front-End & Web Design'],
  'Web Design': ['University of Moratuwa — Web Design for Beginners'],
  'Java & Spring Boot': ['Vadu Maduwa Carpentry System (GitHub)'],
  'Node.js': ['MindSpace', 'QA Management Suite'],
  'Express.js': ['MindSpace', 'QA Management Suite'],
  Python: ['Cisco — Python Essentials 1', 'University of Moratuwa — Python for Beginners'],
  'Socket.IO': ['MindSpace Anonymous Peer & Counselor Chat'],
  MySQL: ['Vadu Maduwa Carpentry System'],
  'MongoDB Atlas': ['MindSpace', 'QA Management Suite'],
  'Spring Data JPA': ['Vadu Maduwa Carpentry System'],
  'Google Gemini AI': ['MindSpace Aura Trilingual AI Companion'],
  'AI Ethics': ['Kaggle — Intro to AI Ethics'],
  'Project Management': ['MindLuster — Effective Project Management'],
  'Git & GitHub': ['github.com/DishmiDahara'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Early Foundations',
    period: 'Badulla & English Academy',
    synopsis: 'Secondary studies in the Technology Stream at Badulla Vishaka Girls’ High School and communication training.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Technology Stream',
        description:
          "Completed G.C.E. Ordinary Level (O/L) and G.C.E. Advanced Level (A/L) in the Technology Stream at Badulla Vishaka Girls' High School.",
        tags: ['G.C.E. O/L', 'G.C.E. A/L', 'Technology Stream'],
        runtime: "Badulla Vishaka Girls' High School",
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Communication Foundations',
        description: 'Completed English studies at Britishway English Academy Sri Lanka.',
        tags: ['English', 'Communication'],
        runtime: 'Mar 2023 – May 2023',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Certifications & Tech Stack',
    period: '2025 – 2026',
    synopsis: 'Building verified foundations in Python, Web Development, API Security, Cloud Infrastructure, AI Ethics, and Project Management.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Python & Web Foundations',
        description:
          'Earned Cisco Python Essentials 1 and University of Moratuwa CODL certificates in Front-End Web Development, Web Design, and Python.',
        tags: ['Cisco', 'UoM CODL', 'Python', 'Front-End'],
        runtime: '2025',
        palette: jade,
      },
      {
        code: 'S02 E02',
        title: 'Security, Cloud & AI Ethics',
        description:
          "Completed API Security Fundamentals '25 (APIsec University), Microsoft Cloud Infrastructure concepts, 10Pearls Cloud Computing Basics, and Kaggle Intro to AI Ethics.",
        tags: ['APIsec', 'Microsoft', '10Pearls', 'Kaggle'],
        runtime: '2025 – 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'SLIATE & GitHub Builds',
    period: '2026 – Present',
    synopsis: 'Information Technology at SLIATE alongside shipping full-stack GitHub projects in Java Spring Boot, MERN, AI, and QA.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Vadu Maduwa & MindSpace',
        description:
          'Shipped Vadu Maduwa (React + Java Spring Boot + MySQL, trilingual EN/SI/TA) and MindSpace (MERN + Socket.IO + Gemini AI), both live on Vercel.',
        tags: ['Java Spring Boot', 'MERN', 'Gemini AI', 'Vercel'],
        runtime: 'GitHub · 2026',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'QA Management Suite',
        description:
          'Built a three-tier MERN STLC testing and defect management platform with test execution runners, one-click bug filing, and RTM reporting.',
        tags: ['STLC', 'RTM', 'Postman', 'Selenium'],
        runtime: 'GitHub · 2026',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'CEYPETCO Internship',
    period: 'Sep 2026 – Present',
    synopsis: 'Quality Assurance & Software Development Intern at Ceylon Petroleum Corporation (CEYPETCO), Colombo.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Official CEYPETCO Website',
        description:
          'Contributed to the official website development project of Ceylon Petroleum Corporation (ceypetco.gov.lk) as part of the Quality Assurance team.',
        tags: ['CEYPETCO', 'Quality Assurance', 'ceypetco.gov.lk'],
        runtime: 'Sep 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'Cross-Functional Quality',
        description:
          'Collaborated on-site in Colombo with Software Engineering and Cybersecurity teammates to deliver reliable digital solutions.',
        tags: ['Software Testing', 'Teamwork', 'On-site Colombo'],
        runtime: 'Ongoing',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'CEYPETCO', detail: 'QA & Software Dev Intern (Colombo)', palette: crimson },
  { label: 'Live corporate', title: 'ceypetco.gov.lk', detail: 'Official website QA team', palette: ocean },
  { label: 'GitHub · Live', title: 'Vadu Maduwa', detail: 'React + Java Spring Boot + MySQL', palette: amber },
  { label: 'GitHub · Live', title: 'MindSpace', detail: 'MERN + Socket.IO + Gemini AI', palette: ocean },
  { label: 'GitHub · QA', title: 'QA Suite', detail: 'STLC, Test Runner & RTM platform', palette: jade },
  { label: 'University', title: 'SLIATE IT', detail: 'IT Undergraduate (2026 – Present)', palette: violet },
  { label: 'Security badge', title: 'API Security', detail: "APIsec University '25 (Credly)", palette: crimson },
  { label: 'Programming', title: 'Python & Java', detail: 'Cisco, UoM & Spring Boot', palette: jade },
  { label: 'Cloud', title: 'Azure & Cloud', detail: 'Microsoft & 10Pearls certified', palette: violet },
  { label: 'AI focus', title: 'AI Ethics', detail: 'Kaggle & Gemini 2.0 integration', palette: amber },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Current Role',
    title: 'CEYPETCO',
    lines: ['Quality Assurance & Software Development Intern', 'Colombo, Western Province, Sri Lanka · On-site'],
    chips: ['ceypetco.gov.lk', 'QA Team', 'Software Development'],
  },
  {
    kicker: 'Education',
    title: 'SLIATE · IT',
    lines: ['Sri Lanka Institute of Advanced Technological Education', "Badulla Vishaka Girls' High School · Britishway English Academy"],
    chips: ['Information Technology', 'Technology Stream'],
  },
  {
    kicker: 'Tech Stack',
    title: 'MERN & Spring',
    lines: ['MongoDB · Express.js · React · Node.js · Socket.IO', 'Java Spring Boot · MySQL · Python · Gemini AI'],
    chips: ['QA Testing', 'MERN', 'Spring Boot', 'MySQL'],
  },
  {
    kicker: 'Certifications',
    title: '9 Verified Credentials',
    lines: ['APIsec University · Cisco · Microsoft · Kaggle', 'University of Moratuwa (CODL) · 10Pearls · MindLuster'],
  },
  {
    kicker: 'Production & GitHub',
    title: 'Five Projects',
    lines: [
      'CEYPETCO Official Website (ceypetco.gov.lk) — QA Team',
      'Vadu Maduwa · MindSpace · QA Management Suite · This Portfolio',
    ],
  },
];

export type ProfileId = 'dishmi' | 'recruiter' | 'developer' | 'qalead';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'dishmi',
    name: 'Dishmi',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'CV, credentials & experience first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'originals', 'skills', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'GitHub repos, live apps & stack first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'qalead',
    name: 'QA Lead',
    blurb: 'CEYPETCO QA, QA Suite & skills first',
    color: '#ffb547',
    order: ['originals', 'moments', 'skills', 'picks', 'journey', 'about', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; image: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • CEYPETCO Intern & SLIATE', image: '/assets/portrait-720.webp', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, image: '/projects/ceypetco-web.webp', palette: amber },
  originals: { nav: 'Projects', card: 'Projects & GitHub', meta: `CEYPETCO • 3 GitHub Repos • Portfolio`, image: '/projects/vadu-maduwa.webp', palette: crimson },
  picks: { nav: 'Top 10', card: 'Top Picks', meta: 'Top 10 Highlights', image: '/projects/mindspace.webp', palette: crimson },
  skills: { nav: 'Skills', card: 'Skill Universe', meta: `${skillCategories.length} Categories • Verified`, image: '/projects/qa-management-suite.webp', palette: ocean },
  moments: { nav: 'Certs', card: 'Credentials', meta: `${certifications.length} Certificates & Highlights`, image: '/certs/apisec-api-security.jpg', palette: amber },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'CV & Experience • View & download', image: '/projects/portfolio-series.webp', palette: violet },
};
