/*
 * All portfolio content lives here. Edit this file to update the site.
 * Every fact on the page comes from the resume (public/Iyyappan-Sivakumar-Resume.pdf).
 *
 * Screenshots: put image files in /public/work/<project-id>/ and list them
 * in that project's `screens` array, e.g. ['/work/club/dashboard.png'].
 * While `screens` is empty, the site shows an illustrative view instead.
 */

export const profile = {
  name: 'Iyyappan Sivakumar',
  title: 'Senior Full Stack Engineer | Golang | Cloud & DevOps',
  location: 'Bengaluru, India',
  email: 'iyyappanrock535@gmail.com',
  phone: '+91 70100 53680',
  linkedin: 'https://www.linkedin.com/in/iyyappan-sivakumar-624242168/',
  github: 'https://github.com/iyyappanrock535',
  whatsapp: 'https://wa.me/917010053680',
  resume: '/Iyyappan-Sivakumar-Resume.pdf?v=2026-12-09',
  availability:
    'Open to Senior Full Stack, Golang and Cloud & DevOps roles. Based in Bengaluru, India.',
};

/*
 * Hero: what a recruiter should know from the first screen alone.
 */
export const hero = {
  status: 'Bengaluru, India · Open to new roles',
  pitch:
    '7+ years building production web and mobile platforms with React, React Native, Go, Python, Node.js and AWS.',
  primary: ['Go (Golang)', 'React.js', 'React Native', 'Node.js'],
  secondary: ['Python', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'PostgreSQL'],
  facts: [
    ['7+ years', 'production web and mobile'],
    ['10K+ users', 'and 10K+ purchases on the platform'],
    ['10-member team', 'leading full-stack delivery'],
  ] as [string, string][],
};

/* About: 3–4 short sentences from the resume summary. */
export const about = [
  'I’m a Senior Full Stack Engineer with 7+ years of experience building and supporting production web and mobile applications across sports management, fintech and education.',
  'I build backend services and APIs in Go, Python and Node.js, and frontends with React.js and React Native, backed by PostgreSQL and Redis.',
  'I also run the cloud and DevOps side: AWS infrastructure and virtual machines, Docker, Kubernetes and CI/CD pipelines with GitHub Actions and Jenkins, through to production support.',
  'Outside work, I build AI and LLM projects with local models through Ollama.',
];

/*
 * Remote working details (section hidden; see `show.timezones`).
 */
export const remote = {
  hoursIST: { start: 13, end: 23.5 },
  noticePeriod: '',
  facts: [
    ['Based in', 'Bengaluru, India (IST, UTC+5:30)'],
  ] as [string, string][],
  cities: [
    { city: 'New York', tz: 'America/New_York' },
    { city: 'Berlin', tz: 'Europe/Berlin' },
    { city: 'Dubai', tz: 'Asia/Dubai' },
    { city: 'Singapore', tz: 'Asia/Singapore' },
  ],
};

export type Featured = {
  id: 'club' | 'athlete' | 'thangam' | 'video';
  name: string;
  url?: string;
  urlLabel?: string;
  company: string;
  summary: string;
  built: string[];
  stack: string[];
  screens: string[];
  caseStudy?: string;
};

/* Professional work */
export const featured: Featured[] = [
  {
    id: 'club',
    name: 'Communiti Club',
    url: 'https://club.communiti.app/',
    urlLabel: 'club.communiti.app',
    company: 'Communiti',
    summary:
      'The web app sports clubs use to run programs, part of a sports-management platform serving 10K+ users and supporting 10K+ purchases.',
    built: [
      'Registration, scheduling, booking and order flows with React.js, Vite and Tailwind CSS',
      'Backend services in Node.js, Sails.js and Express.js on PostgreSQL',
      'Stripe payments with role-based access control and audit trails',
      'Recurring background jobs with Redis and Node.js cron',
    ],
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Sails.js', 'PostgreSQL', 'Redis', 'Stripe'],
    screens: [],
  },
  {
    id: 'athlete',
    name: 'Communiti Athlete and Web Checkout',
    url: 'https://book.communiti.app/',
    urlLabel: 'book.communiti.app',
    company: 'Communiti',
    summary:
      'The athlete-facing booking and checkout products, on the web and as React Native apps for iOS and Android.',
    built: [
      'Athlete web and Web Checkout booking and order flows',
      'React Native apps shipped through the App Store and Google Play',
      'WebSocket chat, push notifications, deep linking and calendar sync',
      'Offline-first sync in the React Native app',
    ],
    stack: ['React.js', 'React Native', 'Expo', 'Node.js', 'WebSockets', 'PostgreSQL'],
    screens: [],
  },
  {
    id: 'thangam',
    name: 'Thangam Capital loan management system',
    url: 'https://thangamcapital.com/',
    urlLabel: 'thangamcapital.com',
    company: 'NBFC client · built at StudioQ Web Solutions',
    summary:
      'A loan management system for an NBFC, covering a loan from onboarding to repayment.',
    built: [
      'Applicant and co-applicant onboarding',
      'Disbursement, repayment schedules and customer ledgers',
      'eNACH e-mandates for automated loan repayments',
      'JWT, RBAC and audit logging, with PDF reports and dashboards',
    ],
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'eNACH', 'JWT', 'RBAC'],
    screens: [],
  },
];

/* Used by the AI video case study page */
export const personal: Featured = {
  id: 'video',
  name: 'AI video generation and automation platform',
  company: 'Personal project',
  summary:
    'An automated pipeline for animated stories and 3D racing videos, from script generation through publishing, with quality checks and human approval.',
  built: [],
  stack: ['Python', 'FastAPI', 'Node.js', 'TypeScript', 'React', 'Redis', 'PostgreSQL', 'Ollama', 'Gemini', 'FFmpeg', 'Three.js', 'Docker'],
  screens: [],
  caseStudy: '#case-ai-video',
};

/*
 * Personal projects. Add a GitHub or demo link by filling `github` or `demo`;
 * a card shows only the links that are filled in.
 */
export type Project = {
  name: string;
  when: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  caseStudy?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    name: 'AI Video Generation & Automation Platform',
    when: 'Aug 2026 – Oct 2026',
    description:
      'An automated pipeline for animated stories and 3D racing videos, from script generation to publishing. Orchestrates Gemini, Qwen3 via Ollama, Sarvam, FLUX.2 Klein and LTX-2.3, with Redis queues, quality checks and human approval.',
    tags: ['Python', 'FastAPI', 'Node.js', 'TypeScript', 'React', 'Redis', 'PostgreSQL', 'Ollama', 'Gemini', 'FFmpeg', 'Three.js', 'Docker'],
    caseStudy: '#case-ai-video',
  },
  {
    name: 'DevInterview AI',
    when: '2026',
    description:
      'A self-hosted interview prep platform. A React/Vite frontend and Node.js/Express API with PostgreSQL and Prisma dispatch AI jobs through BullMQ queues to a Python FastAPI worker running Qwen3 and Gemma 3 locally via Ollama.',
    tags: ['React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Ollama', 'Docker'],
  },
  {
    name: 'FitLens',
    when: 'Oct 2026 – present',
    description:
      'AI body measurement and size recommendation on mobile. A pipeline for capture, pose detection, validation, segmentation, image processing, measurement and size recommendation using MediaPipe and OpenCV.',
    tags: ['React Native', 'Vision Camera', 'MediaPipe', 'OpenCV', 'Node.js', 'TypeScript'],
  },
  {
    name: 'Go + Docker + Kubernetes project',
    when: 'Coming soon',
    description: 'A Go service, containerized with Docker and deployed on Kubernetes. Details and code will be added here.',
    tags: ['Go', 'Docker', 'Kubernetes'],
    placeholder: true,
  },
];

/* Earlier client projects list (section hidden; not on the current resume) */
export const moreProjects: { name: string; domain: string; line: string; stack: string }[] = [];

export const experience = [
  {
    role: 'Senior Full Stack Engineer',
    company: 'Communiti',
    where: 'Sports-management platform · Remote, India',
    when: 'Oct 2025 – present',
    points: [
      'Lead full-stack engineering delivery within a 10-member team for a platform serving 10K+ users and supporting 10K+ purchases.',
      'Build backend services in Go, Python and Node.js, and React.js and React Native apps across 4 products: Club, Athlete, Club Coach and Web Checkout.',
      'Manage AWS infrastructure (EC2, S3, RDS), package services with Docker and run them on Kubernetes, with CI/CD pipelines in GitHub Actions and Jenkins.',
      'Handle production support and release coordination, and mentor engineers through code and architecture reviews.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Communiti',
    where: 'Sports-management platform · Remote, India',
    when: 'Oct 2022 – Oct 2025',
    points: [
      'Built registration, scheduling, booking and order flows for Club web, Athlete web and Web Checkout with React.js, Vite and Tailwind CSS.',
      'Developed backend services in Node.js, Sails.js and Express.js with PostgreSQL.',
      'Integrated Stripe payments with role-based access control and audit trails, supporting the platform’s 10K+ purchases.',
      'Shipped React Native apps for iOS and Android through the App Store and Google Play.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'StudioQ Web Solutions',
    where: 'Puducherry, India',
    when: 'May 2019 – Oct 2022',
    points: [
      'Delivered 5 client web apps and 2 mobile apps with React.js, Redux and React Native (Expo).',
      'Built Thangam Capital, an NBFC loan management system, including eNACH e-mandates for automated repayments.',
      'Built Nurtem, AvailCal and Wardbord, and contributed to Communiti’s Coach, Club and Admin web apps.',
    ],
  },
];

/* Core skills with where they were used; each links to the proof on the page. */
export const coreStack: { name: string; proof: string; href: string }[] = [
  { name: 'Go (Golang)', proof: 'Backend services and APIs for Communiti products', href: '#experience' },
  { name: 'React.js', proof: 'Club web, Athlete web and Web Checkout', href: '#work-club' },
  { name: 'React Native', proof: 'iOS and Android apps in the App Store and Google Play', href: '#work-athlete' },
  { name: 'Node.js', proof: 'Express.js and Sails.js services on PostgreSQL', href: '#work-club' },
  { name: 'Python', proof: 'Backend services, and FastAPI AI workers in personal projects', href: '#projects' },
  { name: 'AWS', proof: 'EC2 virtual machines, S3 and RDS for hosting and production', href: '#experience' },
  { name: 'Docker & Kubernetes', proof: 'Containerized services deployed and managed on Kubernetes', href: '#experience' },
  { name: 'CI/CD', proof: 'GitHub Actions and Jenkins for builds, tests and releases', href: '#experience' },
];

export const skills: [string, string][] = [
  ['Languages', 'Go (Golang), Python, JavaScript (ES2022+), TypeScript, SQL'],
  ['Frontend & Mobile', 'React.js, React Native, Expo, Next.js, Redux, Vite, Tailwind CSS'],
  ['Backend & APIs', 'Go, Node.js, Express.js, Python, FastAPI, REST APIs, GraphQL, WebSockets, microservices'],
  ['Cloud', 'AWS (EC2, S3, RDS, Lambda), Virtual Machines, Linux'],
  ['Containers & DevOps', 'Docker, Kubernetes, GitHub Actions, Jenkins, CI/CD pipelines, deployment automation, monitoring and production support'],
  ['Databases & Queues', 'PostgreSQL, Redis, Prisma, BullMQ, Firebase, Firestore'],
  ['AI / LLM', 'Ollama, Gemini, Qwen3, Gemma 3, LLM integration, FastAPI workers'],
];

export const certifications = [
  {
    name: 'IBM Generative AI Engineering',
    kind: 'Professional Certificate',
    issuer: 'IBM via Coursera',
    date: 'Aug 2026',
    covers: '',
    verify: 'https://coursera.org/verify/professional-cert/385TAM6YF000',
  },
  {
    name: 'Generative AI for Mobile App Developers',
    kind: 'Specialization',
    issuer: 'IBM / SkillUp via Coursera',
    date: 'Dec 2025',
    covers: '',
    verify: 'https://coursera.org/verify/specialization/QT6QWB2SEZCH',
  },
];

/* Extra courses (hidden; not on the current resume). Set show.courses to true to list them. */
export const courses = [
  { name: 'Data Analysis with Python', issuer: 'IBM on Coursera', date: 'Apr 2026', verify: 'https://coursera.org/verify/UEKX69UF7MCG' },
  { name: 'Python for Data Science, AI & Development', issuer: 'IBM on Coursera', date: 'Apr 2026', verify: 'https://coursera.org/verify/8BOIDZVO37FF' },
  { name: 'The Complete React Native + Hooks Course', issuer: 'Udemy', date: 'May 2023', verify: 'https://www.udemy.com/certificate/UC-d40fd389-846a-4de8-8a5c-be2eda82fd2f/' },
  { name: 'Node with React: Fullstack Web Development', issuer: 'Udemy', date: 'May 2022', verify: 'https://www.udemy.com/certificate/UC-f01b0954-d37d-4c45-be9b-be5ff7213077/' },
];

/*
 * Visibility switches. Hidden sections stay in the code.
 * Set a value to true to show that section again.
 */
export const show = {
  testimonials: false,     // client reviews (components/TestimonialsSection.tsx)
  freelancerLink: false,   // freelancer.in profile link in contact and footer
  moreProjects: false,     // earlier client projects list
  timezones: false,        // 'Working across time zones' section (site/Remote.tsx)
  courses: false,          // extra courses under Certifications
};
export const freelancerProfile = 'https://www.freelancer.in/u/iyyappanrock0';
