export interface NavLink {
  label: string;
  href: string;
}

export type ExperienceCategory =
  | "LEADERSHIP"
  | "DEVELOPMENT"
  | "LAB & SECURITY"
  | "TEACHING";

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  current?: boolean;
  categories: ExperienceCategory[];
  tags: string[];
  summary: string;
  desc: string;
  highlights: string[];
  impact?: string;
  liveUrl?: string;
}

export interface ProjectShot {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  tags: string[];
  desc: string;
  evidence?: string;
  layout?: "lead" | "web" | "mobile";
  liveUrl?: string;
  repoUrl?: string;
  screenshots?: ProjectShot[];
}

export interface ResearchItem {
  title: string;
  repoUrl?: string;
  field: string;
  teamSize: number;
  summary: string;
  method: string;
  outcome: string;
  tags: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export const SITE_URL = "https://aditya-zianur.vercel.app";

export const PROFILE = {
  name: "Aditya Zianur",
  fullName: "Aditya Zianur Rahman Setiadi",
  firstName: "ADITYA",
  lastName: "ZIANUR",
  headline:
    "I build web and mobile apps, from a multiplayer game for new students to an emergency app that takes voice reports.",
  pastRole: "Former Head of R&D",
  email: "adityazianurrahman@gmail.com",
  resumeHref: "/AdityaZianur_Resume_2026.pdf",
  photo: "/foto/profile.png",
  location: "Tangerang, Indonesia",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_PARAGRAPHS = [
  `I’m ${PROFILE.fullName}, an Informatics student at Universitas Multimedia Nusantara (UMN). I started building websites in 2023, when I made a Laravel CMS so the staff at SMK STRADA could update their school website.`,
  "At HMIF, I led a five-person R&D team building registration forms and tools for event organizers. I also taught Basic Web Programming labs at UMN, helping students debug their first React projects.",
  "For a freelance Shopify project, I customized the storefront theme in Liquid, including how the logo appears on mobile and how the store displays journal articles.",
  "My research projects have taken me from reading phishing URLs character by character to classifying skin images with two neural networks.",
];

export const SKILLS = [
  ["E-commerce", "Shopify, Liquid, theme customization"],
  [
    "Frontend",
    "HTML, CSS, JavaScript, TypeScript, React, Next.js, Vue.js, Tailwind CSS, Inertia.js",
  ],
  ["Motion & 3D", "GSAP, Framer Motion, Three.js"],
  ["Backend & APIs", "PHP, Laravel, Node.js, Express, FastAPI, Flask, GraphQL"],
  ["Real-time", "Socket.IO, Laravel Reverb, Laravel Echo, Pusher"],
  ["Databases", "MySQL, MongoDB, SQLite"],
  ["ORM", "SQLAlchemy, Eloquent"],
  ["Mobile", "Kotlin, Jetpack Compose, React Native"],
  [
    "AI & data",
    "Python, PyTorch, scikit-learn, XGBoost, NumPy, pandas, Gemini API",
  ],
  ["Testing", "Jest, Pest, PHPStan, Larastan"],
  ["Security", "Kali Linux, WhatWeb, DIRB"],
  ["DevOps", "Git, Docker, Linux, VPS deployment, Vercel"],
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "hmif-head",
    role: "Head of R&D Division",
    org: "HMIF XVI UMN",
    period: "Nov 2025 - Dec 2026",
    current: false,
    categories: ["LEADERSHIP"],
    tags: ["Next.js", "React", "Team Lead", "Product Lifecycle"],
    summary: "Led a five-person R&D team at HMIF.",
    desc: "Led a technical team of five to design and develop digital solutions enhancing the academic experience of Informatics students. Managed the product lifecycle of student-facing applications, from requirement gathering through deployment and maintenance.",
    highlights: [
      "Led a technical team of five across design, development, and delivery.",
      "Owned the full product lifecycle: requirements, deployment, and maintenance.",
      "Built registration and event tools for Informatics students.",
    ],
    impact:
      "Set the engineering standards and technical roadmap for the division.",
    liveUrl: "https://hmif.umn.ac.id",
  },
  {
    id: "hmif-member",
    role: "R&D Division Member",
    org: "HMIF UMN",
    period: "Nov 2024 - Nov 2025",
    categories: ["DEVELOPMENT"],
    tags: ["Laravel", "Web Dev", "Research"],
    summary: "Built and maintained internal organizational web applications.",
    desc: "Developed and maintained organizational web applications to support internal administrative needs. Conducted technical research to support project quality improvements and innovation strategies.",
    highlights: [
      "Developed and maintained organizational web applications for administrative needs.",
      "Ran technical research to drive quality improvements and innovation strategies.",
    ],
    impact:
      "Strengthened internal tooling reliability ahead of the R&D lead role.",
    liveUrl: "https://hmif.umn.ac.id",
  },
  {
    id: "lab-supervisor",
    role: "Lab Supervisor",
    org: "Informatics Laboratory UMN",
    period: "Apr 2025 - Apr 2026",
    current: false,
    categories: ["LAB & SECURITY"],
    tags: ["Cyber Security", "AI Lab", "Administration"],
    summary: "Oversaw the Cyber Security, AI, and Digital Interaction labs.",
    desc: "Managed leadership teams across Cyber Security, AI, and Digital Interaction labs; acted as the primary liaison with the Informatics Study Program. Oversaw administrative operations, workflow management, and facility procurement requests. Completed handover (sertijab) to my successor.",
    highlights: [
      "Managed leadership teams across Cyber Security, AI, and Digital Interaction labs.",
      "Served as the primary liaison with the Informatics Study Program.",
      "Handled administration, workflow management, and facility procurement.",
    ],
    impact: "Completed a clean handover (sertijab) to a successor.",
  },
  {
    id: "lab-teaching-assistant",
    role: "Teaching Assistant: Basic Web Programming",
    org: "Informatics Laboratory UMN",
    period: "Aug 2026 - Dec 2026",
    current: false,
    categories: ["TEACHING"],
    tags: ["HTML", "CSS", "JavaScript", "React", "Teaching", "Mentoring"],
    summary: "Taught weekly labs on front-end development.",
    desc: "Led Basic Web Programming labs and helped students build projects with HTML, CSS, JavaScript and React.",
    highlights: [
      "Taught weekly labs on HTML, CSS, JavaScript and React.",
      "Graded assignments and gave students feedback on their code.",
      "Helped students debug their projects in one-on-one sessions.",
    ],
  },
  {
    id: "inforta-coord",
    role: "Website Division Coordinator",
    org: "INFORTA 2026",
    period: "Mar 2026 - Apr 2026",
    current: false,
    categories: ["LEADERSHIP"],
    tags: ["Express.js", "Socket.io", "Penetration Testing"],
    summary: "Coordinated INFORTA's web build and hardened it via pentesting.",
    desc: "Architected and deployed the official event website and a real-time interactive quiz platform in under one month, using Express.js and Socket.io. Conducted comprehensive penetration testing and security audits to mitigate vulnerabilities.",
    highlights: [
      "Architected and deployed the event site and real-time quiz in under a month.",
      "Built the real-time layer with Express.js and Socket.io.",
      "Ran penetration testing and security audits to close vulnerabilities.",
    ],
    impact: "Shipped a hardened, real-time platform on a one-month deadline.",
  },
  {
    id: "ppif-coord",
    role: "Website Division Coordinator",
    org: "PPIF UMN",
    period: "Jan 2026 - Oct 2026",
    current: false,
    categories: ["LEADERSHIP"],
    tags: ["Laravel", "Inertia.js", "React", "Reverb"],
    summary: "Led the website and live game for PPIF 2026.",
    desc: "Coordinated the development of the Informatics orientation site and a multiplayer game for incoming students.",
    highlights: [
      "Led the web team building the orientation site, event timeline and interactive challenges.",
      "Coordinated a live game that kept the host and players in sync using Laravel Reverb and Echo.",
    ],
    liveUrl: "https://ppif.umn.ac.id",
  },
  {
    id: "fuse-coord",
    role: "Website Division Coordinator",
    org: "FUSE IGNITE 2026",
    period: "Jun 2026 - Sep 2026",
    categories: ["LEADERSHIP"],
    tags: ["Laravel", "Inertia.js", "Backend Architecture", "MySQL"],
    summary:
      "Led backend architecture for HMIF's annual sports and esports competition platform.",
    desc: "Architected and built the backend of a full-featured competition platform using Laravel 13, Inertia.js, and MySQL. Built a five-step registration flow where teams upload screenshots of their bank transfers for admins to review manually. Integrated CAS SSO, live brackets imported from Challonge, attendance tracking and an admin CMS with audit logging. Codebase maintained at 215 tests and 908 assertions with PHPStan at maximum strictness.",
    highlights: [
      "Architected the backend with Laravel 13, MySQL 8.4, and CAS SSO integration.",
      "Built a five-step registration flow where teams upload bank transfer screenshots and admins manually verify each payment.",
      "Delivered live bracket system with Challonge import and attendance tracking.",
      "Maintained 215 tests and 908 assertions with PHPStan at maximum strictness.",
    ],
    impact:
      "Delivered a production-grade competition platform serving HMIF's largest annual event.",
    liveUrl: "https://fuse.umn.ac.id",
  },
  {
    id: "ppif-member",
    role: "Website Division Member",
    org: "PPIF UMN",
    period: "Mar 2025 - Aug 2025",
    categories: ["DEVELOPMENT"],
    tags: ["Next.js", "Frontend", "UI/UX"],
    summary: "Front-end build for the PPIF introduction website.",
    desc: "Collaborated in the front-end development of the official study program introduction website using Next.js. Ensured website responsiveness and cross-browser compatibility across desktop and mobile devices.",
    highlights: [
      "Built front-end features for the study-program introduction site in Next.js.",
      "Ensured responsiveness and cross-browser compatibility.",
    ],
    impact: "Delivered consistent UI/UX across student devices.",
    liveUrl: "https://ppif-2025.vercel.app",
  },
  {
    id: "byte-coord",
    role: "Website Division Coordinator",
    org: "BYTE UMN",
    period: "May 2025 - Nov 2025",
    categories: ["LEADERSHIP"],
    tags: ["Laravel", "Pusher", "Real-time"],
    summary: "Led BYTE's web division with real-time Pusher features.",
    desc: "Led the web division in developing an event website using Laravel and real-time features with the Pusher library. Coordinated development timelines and task distribution to ensure on-time delivery.",
    highlights: [
      "Led the web division building the event site in Laravel.",
      "Added real-time features via the Pusher library.",
      "Coordinated timelines and task distribution for on-time delivery.",
    ],
    impact: "Delivered the event platform on schedule under launch pressure.",
  },
  {
    id: "smk-strada",
    role: "Web Developer Intern",
    org: "SMK STRADA",
    period: "Jul 2023 - Dec 2023",
    categories: ["DEVELOPMENT"],
    tags: ["Laravel", "Eloquent ORM", "MySQL", "CMS"],
    summary: "Internship: built a company-profile CMS in Laravel.",
    desc: "Developed a company profile web application with a custom CMS using the Laravel framework. Utilized Laravel's Eloquent ORM to manage database queries and optimize data storage in MySQL.",
    highlights: [
      "Developed a company-profile web app with a custom Laravel CMS.",
      "Used Eloquent ORM to manage queries and optimize MySQL storage.",
    ],
    impact: "Shipped a maintainable CMS during a six-month internship.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "fuse",
    title: "FUSE IGNITE 2026",
    year: "2026",
    tags: ["Laravel", "Inertia.js", "MySQL", "CAS SSO"],
    desc: "I built the backend for HMIF’s sports and esports competition. Teams sign in with their campus accounts and upload a screenshot of their bank transfer. Organizers verify each payment manually, check teams in and import tournament brackets from Challonge.",
    layout: "lead",
    evidence: "215 tests · 908 assertions",
    liveUrl: "https://fuse.umn.ac.id",
    screenshots: [
      { src: "/projects/fuse/01.webp", width: 1906, height: 916 },
      { src: "/projects/fuse/02.webp", width: 1908, height: 920 },
      { src: "/projects/fuse/03.webp", width: 1905, height: 923 },
      { src: "/projects/fuse/04.webp", width: 1907, height: 920 },
      { src: "/projects/fuse/05.webp", width: 1901, height: 910 },
      { src: "/projects/fuse/06.webp", width: 1911, height: 931 },
      { src: "/projects/fuse/07.webp", width: 1908, height: 914 },
      { src: "/projects/fuse/08.webp", width: 1907, height: 907 },
    ],
  },
  {
    id: "ppif-2026",
    title: "PPIF 2026",
    year: "2026",
    layout: "web",
    tags: ["Laravel", "React", "Inertia.js", "Reverb"],
    desc: "I led the team that built UMN’s Informatics orientation site and a multiplayer game. We used Laravel Reverb to keep the host and players in sync as students solved puzzles and fought a boss together.",
    liveUrl: "https://ppif.umn.ac.id",
    screenshots: [
      { src: "/projects/ppif-2026/01.webp", width: 1919, height: 926 },
      { src: "/projects/ppif-2026/05.webp", width: 1919, height: 929 },
      { src: "/projects/ppif-2026/02.webp", width: 1919, height: 923 },
      { src: "/projects/ppif-2026/03.webp", width: 1919, height: 925 },
      { src: "/projects/ppif-2026/04.webp", width: 1915, height: 911 },
      { src: "/projects/ppif-2026/06.webp", width: 1919, height: 918 },
      { src: "/projects/ppif-2026/07.webp", width: 1919, height: 913 },
    ],
  },
  {
    id: "hmif-web",
    title: "HMIF Official Website",
    year: "2026",
    layout: "web",
    tags: ["Laravel", "React", "MySQL"],
    desc: "I maintained the official site for UMN’s Informatics student association. Students can find out what each division does, catch up on announcements and browse photos from past events in one place.",
    liveUrl: "https://hmif.umn.ac.id",
    screenshots: [
      { src: "/projects/hmif-web/01.webp", width: 1600, height: 774 },
      { src: "/projects/hmif-web/02.webp", width: 1600, height: 770 },
      { src: "/projects/hmif-web/03.webp", width: 1600, height: 770 },
      { src: "/projects/hmif-web/04.webp", width: 1600, height: 772 },
    ],
  },
  {
    id: "blume",
    title: "Blume",
    year: "2026",
    tags: ["React Native", "FastAPI", "Socket.IO"],
    desc: "I worked on Blume’s React Native app and FastAPI backend. The app combines a 22-class skin image classifier with consultation booking.",
    repoUrl: "https://github.com/Morax8/Blume",
    screenshots: [
      { src: "/projects/blume/90.png", width: 364, height: 803 },
      { src: "/projects/blume/100.png", width: 364, height: 803 },
      { src: "/projects/blume/80.png", width: 364, height: 787 },
    ],
  },
  {
    id: "inforta",
    title: "INFORTA 2026 Website",
    year: "2026",
    tags: ["Next.js", "Express.js", "Socket.io"],
    desc: "Our team shipped the event site and a live quiz in under a month. I used Socket.IO to keep players in sync with the host.",
    screenshots: [
      { src: "/projects/inforta/01.webp", width: 1600, height: 774 },
      { src: "/projects/inforta/02.webp", width: 1600, height: 778 },
      { src: "/projects/inforta/03.webp", width: 1600, height: 773 },
      { src: "/projects/inforta/04.webp", width: 1600, height: 779 },
    ],
  },
  {
    id: "binar",
    title: "BinarAksara",
    year: "2026",
    tags: ["Accessibility", "Client-side processing"],
    desc: "Readers can adjust the layout of course material for dyslexia, ADHD or low vision. All text stays in the browser.",
    liveUrl: "https://binar-aksara.vercel.app/",
    repoUrl: "https://github.com/Morax8/BinarAksara",
    screenshots: [{ src: "/projects/binar/01.png", width: 1440, height: 850 }],
  },
  {
    id: "ppif",
    title: "PPIF 2025",
    year: "2025",
    tags: ["Next.js", "Express.js", "Socket.io"],
    desc: "Study program introduction website with an integrated real-time quiz platform for incoming students.",
    liveUrl: "https://ppif-2025.vercel.app",
    screenshots: [
      { src: "/projects/ppif/01.webp", width: 1600, height: 768 },
      { src: "/projects/ppif/02.webp", width: 1600, height: 770 },
      { src: "/projects/ppif/03.webp", width: 1600, height: 765 },
      { src: "/projects/ppif/04.webp", width: 1600, height: 764 },
      { src: "/projects/ppif/05.webp", width: 1600, height: 765 },
      { src: "/projects/ppif/06.webp", width: 1600, height: 768 },
      { src: "/projects/ppif/07.webp", width: 1600, height: 764 },
    ],
  },
  {
    id: "byte",
    title: "BYTE Event Website",
    year: "2025",
    tags: ["Laravel", "Pusher", "MySQL"],
    desc: "Event website with real-time audience interaction via Pusher, optimized for concurrent traffic.",
    repoUrl: "https://github.com/stevjoo/byte2025",
    screenshots: [
      { src: "/projects/byte/01.webp", width: 1600, height: 766 },
      { src: "/projects/byte/02.webp", width: 1600, height: 779 },
      { src: "/projects/byte/03.webp", width: 1600, height: 763 },
      { src: "/projects/byte/04.webp", width: 1600, height: 769 },
      { src: "/projects/byte/05.webp", width: 1600, height: 769 },
    ],
  },
  {
    id: "sigap",
    title: "S!GAP: AI Emergency Dispatcher",
    year: "2026",
    tags: [
      "Kotlin",
      "Android only",
      "Jetpack Compose",
      "Socket.IO",
      "Gemini AI",
    ],
    desc: "We built S!GAP for Garuda Hacks 7.0 as a native Android app using Kotlin and Jetpack Compose. Users can describe an emergency by voice and call a nearby hospital hands-free.",
    repoUrl: "https://github.com/Morax8/SIGAP",
    screenshots: [
      { src: "/projects/sigap/dashboard.webp", width: 1344, height: 2992 },
      { src: "/projects/sigap/facilities.webp", width: 1344, height: 2992 },
      { src: "/projects/sigap/splash.webp", width: 1344, height: 2992 },
    ],
  },
];

export const FEATURED_RESEARCH = {
  title: "SKINDEX v3",
  field: "Computer vision",
  teamSize: 4,
  summary:
    "We combined fine texture details with whole-image patterns to classify 22 skin conditions and skin types.",
  method:
    "We split 32,162 images into training and validation sets. ConvNeXt-Tiny captured local textures and ViT-B/16 captured broader patterns. A single classifier combined both sets of features.",
  outcome:
    "With four-way test-time augmentation, the model achieved a macro F1 of 0.90. We also used the validation set to select the model, so the results need confirmation on an independent test set.",
  tags: ["Deep learning", "ConvNeXt-Tiny", "ViT-B/16"],
  accuracy: "89.46%",
  images: "6,433",
  // Five largest classes by validation support.
  scores: [
    { label: "Eczema / dermatitis", f1: 0.84 },
    { label: "Acne", f1: 0.91 },
    { label: "Benign keratosis", f1: 0.89 },
    { label: "Tinea / ringworm / candidiasis", f1: 0.9 },
    { label: "Herpes zoster", f1: 0.87 },
  ],
};

export const RESEARCH: ResearchItem[] = [
  {
    title: "JagaRepo",
    repoUrl: "https://github.com/codezeros18/jagorepo",
    field: "Software supply chain security",
    teamSize: 5,
    summary:
      "We built a working prototype that helps students and small teams understand dependency risks in Indonesian.",
    method:
      "The app reads npm and Python dependency files, then checks package versions against the Open Source Vulnerabilities database.",
    outcome:
      "Developers get a risk score from 0 to 100, explanations in Indonesian and suggested fixes. They can export the findings as a PDF report.",
    tags: ["Dependency analysis", "OSV API", "Risk scoring"],
  },
  {
    title: "Phishing detection from URLs",
    repoUrl: "https://github.com/Morax8/Phishing-Website-Detection-using-URL-Lexical-Features",
    field: "Machine learning",
    teamSize: 5,
    summary:
      "Can a model spot phishing without opening the website? We compared seven classifiers using only the URL text.",
    method:
      "We started with 651,191 URLs and balanced the data by undersampling. Five models used 25 lexical features. A 1D CNN and a bidirectional GRU learned directly from character sequences.",
    outcome:
      "The bidirectional GRU achieved the highest accuracy in our experiments at 98.31%, with a ROC AUC of 0.998. Random Forest led the models using lexical features at 92.49% accuracy.",
    tags: ["URL analysis", "Random Forest", "Bi-GRU"],
  },
  {
    title: "Binance incident response",
    field: "Cybersecurity case study",
    teamSize: 6,
    summary:
      "We studied how a crypto exchange could contain a security incident and restore wallet operations in a TraderTraitor scenario.",
    method:
      "Our team reviewed identity and access management, endpoint protection and transaction approvals in the scenario. We mapped the findings to the incident response lifecycle.",
    outcome:
      "We proposed an incident response plan for containment and a disaster recovery plan for restoring services, with recommendations for security tools.",
    tags: ["Incident response", "Disaster recovery", "IAM"],
  },
];

export const SOCIALS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@Morax8",
    href: "https://github.com/Morax8",
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "Aditya Zianur",
    href: "https://www.linkedin.com/in/aditya-zianur/",
    icon: "linkedin",
  },
  {
    label: "Email",
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: "mail",
  },
];
