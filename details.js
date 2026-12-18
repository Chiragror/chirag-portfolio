// ============================================================
// PORTFOLIO DETAILS — CHIRAG SINGH
// Update any value below and refresh index.html to see changes.
// ============================================================

const PORTFOLIO_DETAILS = {
  pageTitle: "Chirag Singh | Software Developer",

  // Header Logo: renders as "firstName lastName" (lastName has orange gradient)
  firstName: "Chirag",
  lastName: "Singh",

  // Hero / Home Section
  availabilityBadge: "Software Developer @ Zeonix Global Pvt. Ltd. • Chandigarh",
  heroName: "Chirag Singh",
  role: "Software Developer",
  rolesList: [
    "Software Developer",
    "Full-Stack Engineer",
    "Angular & Node.js Specialist",
    "Automation & AI Builder"
  ],
  heroBio:
    "B.Tech IT graduate (CGPA 8.13/10) engineering enterprise web platforms, GraphQL & REST microservices, PostgreSQL architectures, Electron.js desktop tools, and Selenium automation systems that cut manual processing time by up to 40%.",
  profileImage: "image.jpg",
  hireButtonText: "Hire Me",
  contactButtonText: "View Projects",

  heroMetrics: [
    { value: "-40%", label: "Manual Processing Time" },
    { value: "-30%", label: "Document Errors" },
    { value: "+35%", label: "System Reliability" },
    { value: "8.13", label: "B.Tech IT CGPA" }
  ],

  // Social & Direct Contact Links
  socials: {
    github: "https://github.com/Chiragror",
    linkedin: "https://www.linkedin.com/in/chiragsingh31/",
    email: "mailto:chiragsingh3102@gmail.com",
    phone: "tel:+918789935189"
  },

  // About Section
  aboutBio:
    "I am a Software Developer at Zeonix Global Pvt. Ltd., Chandigarh (Dec 2024 – Present) with a B.Tech in Information Technology from Kurukshetra University (2020–2024, CGPA: 8.13 / 10). I build production software across the full stack—from reactive Angular & TypeScript UIs and Electron.js Windows apps to GraphQL/Node.js APIs and tuned PostgreSQL schemas.",
  aboutExtraBio:
    "Across enterprise platforms like ZEO CRM, ZEO Verify, and cross-platform Selenium Automation Bots, I have reduced network overhead by 20%, improved query performance by 15%, boosted user engagement by 25% via Firebase & Metabase, integrated DigiLocker verification, and delivered AI-powered document authenticity & proctored interview systems.",

  // Categorized Skills Matrix
  skills: {
    languages: ["JavaScript (ES6+)", "TypeScript", "SQL", "Bash"],
    frontend: ["Angular", "Tailwind CSS", "Material UI", "Electron.js"],
    backend: [
      "Node.js",
      "Express.js",
      "GraphQL",
      "REST APIs",
      "Microservices",
      "JWT",
      "RBAC",
      "WSO2"
    ],
    dataAndTools: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Selenium",
      "Metabase",
      "Git",
      "Linux"
    ]
  },

  experience: [
    {
      company: "Zeonix Global Pvt. Ltd., Chandigarh",
      role: "Software Developer",
      period: "Dec 2024 – Present",
      summary:
        "Leading end-to-end engineering across ZEO CRM, ZEO Verify, Windows desktop PDF tooling, DigiLocker & AI verification, and cross-platform Selenium WebDriver automation."
    }
  ],

  education: [
    {
      institution: "Kurukshetra University, Kurukshetra, Haryana",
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
      institution: "Kendriya Vidyalaya No.1 Ambala Cantt, Haryana",
      degree: "Higher Secondary — Science (Physics, Chemistry, Maths, Hindi, English)",
      period: "Mar 2020",
      score: "72%"
    }
  ],

  awards: [
    {
      icon: "bx bx-certification",
      title: "OCI Certified Data Science Professional 2025",
      issuer: "Oracle Cloud Infrastructure"
    },
    {
      icon: "bx bxl-react",
      title: "React Basics & Advanced",
      issuer: "Meta via Coursera"
    },
    {
      icon: "bx bx-globe",
      title: "Model United Nations (MUN)",
      issuer: "Organised & Participated — Inter-School/College"
    }
  ],

  // Services / Engineering Capabilities (3 cards)
  services: [
    {
      icon: "bx bxl-angular",
      title: "Full-Stack & Desktop UI",
      description:
        "Crafting reactive Angular & TypeScript web apps, Tailwind CSS & Material UI design systems, custom image croppers, and Electron.js Windows desktop launchers.",
      tags: ["Angular", "TypeScript", "Tailwind CSS", "Electron.js"]
    },
    {
      icon: "bx bx-server",
      title: "APIs, Security & Databases",
      description:
        "Architecting scalable Node.js, Express.js, GraphQL, and REST microservices secured with JWT, RBAC, and WSO2 alongside indexed PostgreSQL, MongoDB, and MySQL.",
      tags: ["Node.js", "GraphQL", "PostgreSQL", "JWT & RBAC"]
    },
    {
      icon: "bx bx-bot",
      title: "Automation & AI Workflows",
      description:
        "Building cross-platform Selenium WebDriver bots, DigiLocker verification, PDF manipulation engines, Firebase alerts, Metabase BI, and AI proctoring.",
      tags: ["Selenium", "DigiLocker API", "Metabase", "AI Verification"]
    }
  ],

  // Projects Section (6 real engineering modules from Zeonix Global Pvt. Ltd.)
  projects: [
    {
      category: "fullstack",
      categoryLabel: "Full-Stack & CRM",
      previewType: "crm",
      metric: "-20% Network Overhead • +25% Engagement",
      title: "ZEO CRM Platform",
      description:
        "Enterprise CRM powered by Angular reactive CRUD forms, GraphQL & Node APIs, indexed PostgreSQL storage, Firebase push reminders, and Metabase analytics dashboards.",
      stack: ["Angular", "TypeScript", "GraphQL", "Node.js", "PostgreSQL", "Metabase"],
      highlights: [
        "Architected advanced reactive forms using Angular and TypeScript with full CRUD operations, and built GraphQL and Node APIs reducing network overhead by 20%.",
        "Implemented PostgreSQL database architecture for enterprise-grade storage, optimizing complex queries and indexing strategies to boost performance by 15%.",
        "Engineered an automated push notification system using Firebase for customized reminders and interactive Metabase dashboards, improving user engagement by 25%."
      ],
      link: "#"
    },
    {
      category: "automation",
      categoryLabel: "Desktop & Tooling",
      previewType: "pdf",
      metric: "-30% Manual Errors",
      title: "CRM Desktop & PDF Editor",
      description:
        "Windows desktop application launcher pre-populated with live CRM data alongside a feature-rich PDF Editor supporting compression, merging, and editing.",
      stack: ["Electron.js", "TypeScript", "Windows UI", "PDF Engine"],
      highlights: [
        "Integrated Windows desktop application launcher with pre-populated CRM data for instant workflow execution.",
        "Built a feature-rich PDF Editor supporting compression, merging, and in-app document editing.",
        "Reduced manual errors by 30% across high-volume document processing operations."
      ],
      link: "#"
    },
    {
      category: "automation",
      categoryLabel: "Automation",
      previewType: "bots",
      metric: "-40% Manual Processing Time",
      title: "Selenium Automation Bots",
      description:
        "Cross-platform Selenium WebDriver (Node.js) bots automating Murdoch University admissions and international student insurance workflows across Linux, Windows, and macOS.",
      stack: ["Node.js", "Selenium WebDriver", "Linux", "Windows", "macOS"],
      highlights: [
        "Developed intelligent Selenium WebDriver (Node.js) automation bots for Murdoch University admissions and international student insurance workflows, cutting manual processing time by 40%.",
        "Engineered cross-platform automation solutions compatible with Linux, Windows, and macOS featuring version control and online/offline status monitoring."
      ],
      link: "#"
    },
    {
      category: "automation",
      categoryLabel: "Security & Desktop",
      previewType: "pipeline",
      metric: "+35% Reliability • Zero Local Storage",
      title: "Zero-Storage Upload Pipeline",
      description:
        "Compliant document streaming pipeline uploading confidential files directly from database to target applications without local disk writes, paired with custom Windows UI.",
      stack: ["Node.js", "Windows UI", "DB Streaming", "Logging & Retry"],
      highlights: [
        "Implemented a secure document handling pipeline that uploads confidential files directly from database to applications without local storage, ensuring full data security and compliance.",
        "Designed intuitive custom user interfaces for Windows applications with structured error handling, logging, and automated retry mechanisms, improving reliability by 35%."
      ],
      link: "#"
    },
    {
      category: "ai",
      categoryLabel: "AI & Verification",
      previewType: "verify",
      metric: "+35% Data Accuracy • +30% Efficiency",
      title: "ZEO Verify & DigiLocker",
      description:
        "AI-powered document verification suite with Angular reactive validation, token-auth password reset, custom image cropper, PDF HTML extraction, and DigiLocker API.",
      stack: ["Angular", "Token Auth", "DigiLocker API", "PDF Manipulator", "AI Checks"],
      highlights: [
        "Built dynamic Angular reactive forms with comprehensive validation logic and secure password reset with token-based authentication, improving data accuracy by 35%.",
        "Developed responsive UI components with a custom image cropper for profile picture uploads across devices.",
        "Built an AI-powered document verification system with authenticity checks and a PDF Manipulator capable of HTML extraction and targeted content highlighting.",
        "Integrated the DigiLocker API to securely retrieve and validate genuine government-issued documents, eliminating manual submission and improving verification efficiency by 30%."
      ],
      link: "#"
    },
    {
      category: "ai",
      categoryLabel: "AI & Proctoring",
      previewType: "interview",
      metric: "Multi-Signal AI Evaluation",
      title: "AI Proctored Interview Platform",
      description:
        "Intelligent candidate evaluation platform combining sentiment analysis, background audio monitoring, eyeball pattern detection, and face movement detection.",
      stack: ["AI / ML", "Sentiment Analysis", "Audio Monitoring", "Gaze & Face Tracking"],
      highlights: [
        "Developed an AI-powered interview platform enabling intelligent and proctored candidate evaluation.",
        "Incorporated real-time sentiment analysis, background audio monitoring, eyeball pattern detection, and face movement detection."
      ],
      link: "#"
    }
  ],

  // Contact & Footer
  contactEmail: "chiragsingh3102@gmail.com",
  contactPhone: "+91-8789935189",
  location: "Chandigarh / Ambala, India",
  copyrightName: "Chirag Singh"
};
