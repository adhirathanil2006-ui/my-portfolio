/**
 * ============================================================================
 * NEXUS PORTFOLIO — CENTRALIZED CONFIGURATION
 * ============================================================================
 */

export type ProjectStatus = "planned" | "in-progress" | "completed";

export interface DomainNodeConfig {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  targetSection: string;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  angleOffset: number;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  status: ProjectStatus;
  category: string;
  accentColor: string;
  githubUrl: string;
  liveUrl: string;
  highlights: string[];
}

export interface SkillNode {
  name: string;
  category: "Programming" | "Web" | "Data and AI" | "Other";
  level: number;
  note?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  type: "Education" | "Internship" | "Milestone" | "Certification";
  title: string;
  organization: string;
  location?: string;
  description: string;
  isPlaceholder?: boolean;
}

export const PORTFOLIO_CONFIG = {
  brand: {
    name: "NEXUS",
    subtitle: "DIGITAL UNIVERSE // v1.0",
  },

  identity: {
    fullName: "Adhirath C. Anil",
    role: "B.Tech IT Student & Creative Developer",
    college: "Viswajyothi College of Engineering and Technology",
    school: "Geethanjali All India Senior Secondary School",
    schoolLocation: "Erode, Tamil Nadu",
    location: "Kerala, India",
    statusText: "AVAILABLE FOR OPPORTUNITIES",
    profileImage: "./profile.jpg",
  },

  hero: {
    headline: "BUILDING BEYOND THE INTERFACE.",
    subheadline:
      "Exploring technology, intelligence & creative engineering.",
    intro:
      "B.Tech IT student crafting intelligent systems, AI experiments, and interactive 3D web experiences.",
    primaryCta: "Explore Projects",
    secondaryCta: "Contact Me",
  },

  domains: [
    {
      id: "ai",
      label: "Artificial Intelligence",
      shortLabel: "AI / ML",
      description: "ML, NLP & predictive modeling in Python.",
      targetSection: "#projects",
      color: "#a855f7",
      orbitRadius: 2.85,
      orbitSpeed: 0.34,
      angleOffset: 0,
    },
    {
      id: "web",
      label: "Web Development",
      shortLabel: "WEB DEV",
      description: "React, TypeScript & spatial WebGL interfaces.",
      targetSection: "#projects",
      color: "#06b6d4",
      orbitRadius: 3.15,
      orbitSpeed: 0.28,
      angleOffset: 1.25,
    },
    {
      id: "data",
      label: "Data Analytics",
      shortLabel: "ANALYTICS",
      description: "BI dashboards & insights with Pandas & Plotly.",
      targetSection: "#skills",
      color: "#38bdf8",
      orbitRadius: 2.95,
      orbitSpeed: 0.31,
      angleOffset: 2.5,
    },
    {
      id: "cloud",
      label: "Cloud Computing",
      shortLabel: "CLOUD",
      description: "Telemetry, APIs & scalable cloud workflows.",
      targetSection: "#skills",
      color: "#818cf8",
      orbitRadius: 3.3,
      orbitSpeed: 0.24,
      angleOffset: 3.75,
    },
    {
      id: "swe",
      label: "Software Engineering",
      shortLabel: "SWE",
      description: "C++, Python, Git & database architecture.",
      targetSection: "#about",
      color: "#c084fc",
      orbitRadius: 2.75,
      orbitSpeed: 0.37,
      angleOffset: 5.0,
    },
  ] satisfies DomainNodeConfig[],

  about: {
    eyebrow: "01 // THE HUMAN BEHIND THE CODE",
    headline: "CURIOUS BY NATURE. BUILT TO CREATE.",
    lead: "B.Tech IT student at Viswajyothi College of Engineering and Technology, Kerala — originally schooled up to Class 12 in Erode, Tamil Nadu.",
    pillars: [
      {
        code: "SYS.01",
        title: "IT Foundation",
        text: "Algorithms, DBMS & software architecture.",
      },
      {
        code: "SYS.02",
        title: "AI & ML Labs",
        text: "Python, Scikit-learn & NLP exploration.",
      },
      {
        code: "SYS.03",
        title: "Spatial Web",
        text: "React, TypeScript & Three.js graphics.",
      },
      {
        code: "SYS.04",
        title: "Problem Solving",
        text: "Clean, modular, performance-first builds.",
      },
    ],
  },

  projects: [
    {
      id: "insightx",
      number: "01",
      title: "INSIGHTX",
      tagline: "AI-Powered Business Intelligence",
      description:
        "Automated KPI insights and interactive ML forecasting inside a Streamlit workspace.",
      techStack: ["Python", "Pandas", "Streamlit", "Plotly", "ML"],
      status: "planned",
      category: "Data & AI",
      accentColor: "#a855f7",
      githubUrl: "",
      liveUrl: "",
      highlights: ["Automated KPI Insights", "Plotly Dashboards", "ML Forecasting"],
    },
    {
      id: "ai-resume-analyzer",
      number: "02",
      title: "AI RESUME ANALYZER",
      tagline: "NLP Resume & Role Matcher",
      description:
        "Parses resumes and scores skill alignment against target job descriptions.",
      techStack: ["Python", "NLP", "Machine Learning", "Flask"],
      status: "planned",
      category: "Applied NLP",
      accentColor: "#06b6d4",
      githubUrl: "",
      liveUrl: "",
      highlights: ["NLP Skill Extraction", "Role Fit Scoring", "Flask API"],
    },
    {
      id: "ecommerce-platform",
      number: "03",
      title: "E-COMMERCE PLATFORM",
      tagline: "Full-Stack Shopping Engine",
      description:
        "Component-driven storefront with REST APIs, cart state, and MongoDB persistence.",
      techStack: ["JavaScript", "React", "Node.js", "MongoDB"],
      status: "planned",
      category: "Full-Stack Web",
      accentColor: "#38bdf8",
      githubUrl: "",
      liveUrl: "",
      highlights: ["React Storefront", "Node.js APIs", "MongoDB Schemas"],
    },
    {
      id: "network-intrusion-detection",
      number: "04",
      title: "NETWORK INTRUSION DETECTION",
      tagline: "ML Threat Classifier",
      description:
        "Detects anomalous network traffic patterns using supervised classification.",
      techStack: ["Python", "Scikit-learn", "Pandas"],
      status: "planned",
      category: "Security & ML",
      accentColor: "#818cf8",
      githubUrl: "",
      liveUrl: "",
      highlights: ["Traffic Feature Engineering", "Threat Classification", "Precision Metrics"],
    },
    {
      id: "cloud-resource-monitor",
      number: "05",
      title: "CLOUD RESOURCE MONITOR",
      tagline: "Infrastructure Telemetry Hub",
      description:
        "Monitors compute metrics, API health, and cloud utilization thresholds.",
      techStack: ["Python", "Cloud Computing", "APIs"],
      status: "planned",
      category: "Cloud & Infra",
      accentColor: "#c084fc",
      githubUrl: "",
      liveUrl: "",
      highlights: ["API Telemetry Polling", "Threshold Alerts", "Usage Breakdown"],
    },
    {
      id: "creative-web-experiments",
      number: "06",
      title: "CREATIVE WEB EXPERIMENTS",
      tagline: "Spatial UI & WebGL Studies",
      description:
        "Interactive 3D scenes, kinetic typography, and fluid motion prototypes.",
      techStack: ["TypeScript", "Three.js", "GSAP", "CSS3"],
      status: "in-progress",
      category: "Creative Tech",
      accentColor: "#22d3ee",
      githubUrl: "",
      liveUrl: "",
      highlights: ["3D Particle Worlds", "Kinetic Type", "Motion Systems"],
    },
  ] satisfies ProjectItem[],

  skills: [
    { name: "Python", category: "Programming", level: 78 },
    { name: "C++", category: "Programming", level: 70 },
    { name: "JavaScript", category: "Programming", level: 74 },

    { name: "HTML", category: "Web", level: 85 },
    { name: "CSS", category: "Web", level: 82 },
    { name: "JavaScript", category: "Web", level: 74 },
    { name: "React", category: "Web", level: 55, note: "learning" },

    { name: "NumPy", category: "Data and AI", level: 68 },
    { name: "Pandas", category: "Data and AI", level: 72 },
    { name: "Matplotlib", category: "Data and AI", level: 66 },
    { name: "Scikit-learn", category: "Data and AI", level: 64 },
    { name: "Machine Learning", category: "Data and AI", level: 65 },

    { name: "Git", category: "Other", level: 75 },
    { name: "GitHub", category: "Other", level: 76 },
    { name: "Database Management", category: "Other", level: 70 },
    { name: "Cloud Computing", category: "Other", level: 58 },
  ] satisfies SkillNode[],

  timeline: [
    {
      id: "btech-it",
      period: "Present (Edit Years)",
      type: "Education",
      title: "B.Tech in Information Technology",
      organization: "Viswajyothi College of Engineering and Technology",
      location: "Kerala, India",
      description:
        "Software engineering, data structures, DBMS, and applied AI exploration.",
    },
    {
      id: "nest-digital",
      period: "Internship (Edit Dates)",
      type: "Internship",
      title: "Data Science & Machine Learning Internship",
      organization: "Nest Digital",
      location: "Kerala, India",
      description:
        "Hands-on data preprocessing, exploratory analysis, and ML fundamentals.",
    },
    {
      id: "school-class-12",
      period: "Up to Class 12",
      type: "Education",
      title: "Senior Secondary Education (Till Class 12)",
      organization: "Geethanjali All India Senior Secondary School",
      location: "Erode, Tamil Nadu, India",
      description:
        "Completed schooling up to Class 12 with foundational science and computing studies.",
    },
    {
      id: "cert-placeholder",
      period: "Editable Slot",
      type: "Certification",
      title: "Additional Certifications",
      organization: "Issuing Organization (Placeholder)",
      description:
        "Add verified credentials, workshops, or hackathon milestones here.",
      isPlaceholder: true,
    },
  ] satisfies TimelineEntry[],

  contact: {
    headline: "HAVE AN IDEA? LET'S BUILD SOMETHING EXTRAORDINARY.",
    subtext: "Open to internships, AI builds & creative engineering.",
    email: "adhirathanil2006@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/your-linkedin-profile",
    githubUrl: "https://github.com/adhirathanil2006-ui",
    resumeUrl: "",
  },

  aiSuggestedQuestions: [
    "Who is this developer?",
    "Where did he study till Class 12?",
    "What technologies does he use?",
    "Explain the InsightX project.",
    "What are his strongest technical interests?",
    "How can I contact him?",
  ],
};
