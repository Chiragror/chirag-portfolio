import {
  CertificationItem,
  EducationItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
  WorkExperience
} from "../models/portfolio.model";

export const PROFILE: ProfileInfo = {
  name: "Chirag Singh",
  role: "Software Developer",
  company: "Zeonix Global Pvt. Ltd.",
  location: "Chandigarh, India",
  bio: "Software Developer working with Angular, TypeScript, Node.js, GraphQL, PostgreSQL, and Selenium. B.Tech IT graduate from Kurukshetra University.",
  photoUrl: "image.png",
  email: "chiragsingh3102@gmail.com",
  phone: "+91-8789935189",
  github: "https://github.com/Chiragror",
  linkedin: "https://www.linkedin.com/in/chiragsingh31/"
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "SQL", "Bash"]
  },
  {
    label: "Frontend & Desktop",
    items: ["Angular", "Tailwind CSS", "Material UI", "Electron.js"]
  },
  {
    label: "Backend, APIs & Auth",
    items: [
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "Microservices",
      "JWT",
      "RBAC",
      "WSO2"
    ]
  },
  {
    label: "Databases, Automation & Tools",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Selenium",
      "Metabase",
      "Git",
      "Linux"
    ]
  }
];

export const EXPERIENCE: WorkExperience = {
  company: "Zeonix Global Pvt. Ltd.",
  location: "Chandigarh",
  role: "Software Developer",
  period: "Dec 2024 – Present",
  projects: [
    {
      title: "ZEO CRM",
      stack: [
        "Angular",
        "TypeScript",
        "GraphQL",
        "Node.js",
        "PostgreSQL",
        "Firebase",
        "Metabase",
        "Electron.js"
      ],
      bullets: [
        "Architected advanced reactive forms using Angular and TypeScript with full CRUD operations, and built GraphQL and Node APIs reducing network overhead by 20%.",
        "Implemented PostgreSQL database architecture, optimizing complex queries and indexing strategies to improve application performance by 15%.",
        "Built an automated push notification system using Firebase for customized reminders and interactive dashboards using Metabase, improving user engagement by 25%.",
        "Integrated a Windows desktop application launcher with pre-populated CRM data and built a PDF Editor supporting compression, merging, and editing, reducing manual errors by 30%."
      ]
    },
    {
      title: "Selenium Automation Bots",
      stack: ["Node.js", "Selenium WebDriver", "Linux", "Windows", "macOS"],
      bullets: [
        "Built Selenium WebDriver (Node.js) automation bots for Murdoch University admissions and international student insurance workflows, cutting manual processing time by 40%.",
        "Implemented a secure document handling pipeline uploading confidential files directly from database to applications without local storage.",
        "Engineered cross-platform automation compatible with Linux, Windows, and macOS with version control and online/offline status monitoring.",
        "Designed custom Windows UIs with error handling, logging, and automated retry mechanisms, improving reliability by 35%."
      ]
    },
    {
      title: "ZEO Verify",
      stack: ["Angular", "TypeScript", "DigiLocker API", "PDF Manipulator", "AI Checks"],
      bullets: [
        "Built dynamic Angular reactive forms with validation logic and token-based password reset, improving data accuracy by 35%.",
        "Created responsive UI components with a custom image cropper for profile picture uploads.",
        "Built an AI document verification system with authenticity checks and a PDF Manipulator for HTML extraction and targeted content highlighting.",
        "Integrated the DigiLocker API to retrieve and validate government-issued documents, improving verification efficiency by 30%.",
        "Developed an AI-powered interview platform with sentiment analysis, background audio monitoring, eyeball pattern detection, and face movement detection."
      ]
    }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "zeo-crm",
    title: "ZEO CRM & Desktop PDF Editor",
    context: "Zeonix Global Pvt. Ltd.",
    category: "fullstack",
    summary:
      "Enterprise CRM built with Angular reactive forms, GraphQL/Node.js APIs, PostgreSQL, Firebase reminders, Metabase dashboards, and a Windows PDF editor.",
    highlights: [
      "20% lower network overhead via GraphQL and Node APIs",
      "15% faster query execution with PostgreSQL indexing",
      "25% higher engagement with Firebase + Metabase",
      "30% fewer manual errors using Windows launcher + PDF merge/compress tool"
    ],
    stack: ["Angular", "TypeScript", "GraphQL", "Node.js", "PostgreSQL", "Metabase"]
  },
  {
    id: "selenium-bots",
    title: "Selenium Automation Bots",
    context: "Zeonix Global Pvt. Ltd.",
    category: "automation",
    summary:
      "Cross-platform Node.js & Selenium WebDriver bots automating Murdoch University admissions and student insurance with zero-local-storage file streaming.",
    highlights: [
      "40% reduction in manual admissions & insurance processing time",
      "Direct DB-to-application confidential document upload with no local disk storage",
      "35% reliability boost via structured logging, error handling, and auto-retry",
      "Cross-platform support across Linux, Windows, and macOS"
    ],
    stack: ["Node.js", "Selenium", "Linux", "Windows", "macOS"]
  },
  {
    id: "zeo-verify",
    title: "ZEO Verify & DigiLocker Suite",
    context: "Zeonix Global Pvt. Ltd.",
    category: "ai",
    summary:
      "Document & candidate verification platform combining Angular reactive validation, DigiLocker API retrieval, PDF HTML extraction, and AI proctoring.",
    highlights: [
      "35% higher data accuracy with Angular reactive forms & token auth",
      "30% faster verification via DigiLocker API government document checks",
      "PDF Manipulator supporting HTML extraction & targeted highlighting",
      "AI interview proctoring: sentiment, background audio, gaze & face movement"
    ],
    stack: ["Angular", "TypeScript", "DigiLocker API", "Token Auth", "AI Verification"]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Kurukshetra University",
    location: "Kurukshetra, Haryana",
    degree: "B.Tech Information Technology",
    period: "Aug 2020 – May 2024",
    score: "CGPA: 8.13 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "OOP",
      "Cryptography & Network Security",
      "Cloud Computing",
      "Software Engineering",
      "Web Technologies"
    ]
  },
  {
    institution: "Kendriya Vidyalaya No.1 Ambala Cantt",
    location: "Haryana",
    degree: "Higher Secondary — Science (Physics, Chemistry, Maths, Hindi, English)",
    period: "Mar 2020",
    score: "72%"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Certified Data Science Professional 2025",
    issuer: "Oracle Cloud Infrastructure"
  },
  {
    title: "React Basics & Advanced",
    issuer: "Meta via Coursera"
  },
  {
    title: "Inter-School/College Model United Nations",
    issuer: "Organised & Participated"
  }
];
