export const PROFILE = {
  name: "Patrick Ubong Kingsley",
  fullName: "Patrick Ubong Kingsley",
  title: "Full-Stack Software Engineer",
  tagline: "6+ Years Scaling Production-Grade Web & Mobile Apps",
  email: "patrickubongkingsley@gmail.com",
  phone: "+234 903 295 0887",
  location: "Nigeria",
  resumeUrl: "/Patrick_Ubong_Kingsley_Resume.pdf",

  metrics: {
    yearsExperience: "6+",
    runtimeErrorReduction: "25%",
  },

  social: {
    github: "https://github.com/patrickubong",
    linkedin: "https://linkedin.com/in/patrickubong",
  },
} as const;

export const SKILLS = {
  frontend: {
    title: "Frontend",
    color: "#00f5ff",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "Vue.js", level: 85 },
      { name: "TypeScript", level: 90 },
      { name: "Redux Toolkit", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  backend: {
    title: "Backend",
    color: "#8b5cf6",
    items: [
      { name: "Node.js", level: 93 },
      { name: "Express.js", level: 90 },
      { name: "REST APIs", level: 95 },
      { name: "GraphQL", level: 85 },
      { name: "JWT Auth", level: 90 },
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 85 },
    ],
  },
  mobile: {
    title: "Mobile",
    color: "#ec4899",
    items: [
      { name: "React Native", level: 90 },
      { name: "Expo", level: 88 },
    ],
  },
  tools: {
    title: "DevOps & Tools",
    color: "#10b981",
    items: [
      { name: "Git/GitHub", level: 92 },
      { name: "Docker", level: 80 },
      { name: "AWS", level: 75 },
      { name: "Vercel", level: 90 },
      { name: "CI/CD", level: 82 },
    ],
  },
} as const;

export const EXPERIENCE = [
  {
    id: 1,
    company: "Forkhivetec",
    role: "Senior Full-Stack Developer",
    period: "2021 - Present",
    startYear: 2021,
    endYear: null,
    description: "Leading development of scalable web and mobile applications",
    highlights: [
      "Achieved 25% reduction in runtime errors via performance optimization",
      "Led frontend architecture decisions for multiple client projects",
      "Mentored junior developers and conducted code reviews",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: 2,
    company: "Cafia Inc",
    role: "Full-Stack Developer",
    period: "2019 - 2021",
    startYear: 2019,
    endYear: 2021,
    description: "Built and maintained production applications serving thousands of users",
    highlights: [
      "Developed mobile banking solutions with React Native",
      "Implemented secure authentication systems with JWT",
      "Optimized database queries for improved performance",
    ],
    techStack: ["React Native", "Express.js", "MongoDB", "JWT"],
  },
  {
    id: 3,
    company: "Skill-Up Technologies",
    role: "Junior Developer",
    period: "2017 - 2019",
    startYear: 2017,
    endYear: 2019,
    description: "Foundation years building web applications and learning industry best practices",
    highlights: [
      "Built responsive web applications using React.js",
      "Collaborated on RESTful API development",
      "Gained expertise in agile development methodologies",
    ],
    techStack: ["React", "JavaScript", "Node.js", "MongoDB"],
  },
] as const;

export const PROJECTS = [
  {
    id: 1,
    title: "Mobile Banking App",
    subtitle: "Secure Financial Platform",
    description: "A full-featured mobile banking application with secure authentication, real-time transactions, and intuitive UX design.",
    techStack: ["React Native", "JWT", "Node.js", "MongoDB"],
    category: "Mobile",
    metrics: ["50K+ Users", "99.9% Uptime", "Bank-Grade Security"],
    color: "#00f5ff",
  },
  {
    id: 2,
    title: "Property Listing Platform",
    subtitle: "Real Estate Marketplace",
    description: "A comprehensive property listing platform with advanced search, virtual tours, and agent management system.",
    techStack: ["Next.js", "PostgreSQL", "Prisma", "AWS S3"],
    category: "Web",
    metrics: ["10K+ Listings", "500K Monthly Views", "Real-time Updates"],
    color: "#8b5cf6",
  },
  {
    id: 3,
    title: "Attendance Tracking System",
    subtitle: "Enterprise HR Solution",
    description: "An enterprise-grade attendance and workforce management system with biometric integration and reporting.",
    techStack: ["Node.js", "MongoDB", "Express", "WebSockets"],
    category: "Enterprise",
    metrics: ["100+ Companies", "50K+ Employees", "Real-time Sync"],
    color: "#10b981",
  },
  {
    id: 4,
    title: "Financial Dashboard",
    subtitle: "Analytics & Reporting",
    description: "A sophisticated financial dashboard with real-time data visualization, custom reports, and predictive analytics.",
    techStack: ["Vue.js", "GraphQL", "D3.js", "PostgreSQL"],
    category: "Analytics",
    metrics: ["Real-time Data", "Custom Reports", "Predictive AI"],
    color: "#ec4899",
  },
] as const;

export const EDUCATION = {
  degree: "Bachelor of Science",
  field: "Mathematics & Statistics",
  university: "University of Port Harcourt",
  location: "Nigeria",
  description: "Strong foundation in logical thinking, data analysis, and problem-solving that underpins all software engineering decisions.",
} as const;

// Fast terminal logs - total ~2 seconds
export const TERMINAL_LOGS = [
  { text: "Initializing system...", delay: 0 },
  { text: "[OK] Next.js 15............ loaded", delay: 100 },
  { text: "[OK] TypeScript 5.x....... loaded", delay: 200 },
  { text: "[OK] React 19............ loaded", delay: 300 },
  { text: "[OK] Node.js 20.......... loaded", delay: 400 },
  { text: "[OK] Three.js............ loaded", delay: 500 },
  { text: "[OK] PostgreSQL.......... connected", delay: 600 },
  { text: "[OK] MongoDB............. connected", delay: 700 },
  { text: "", delay: 800 },
  { text: "System ready.", delay: 900 },
  { text: "", delay: 1000 },
  { text: "═══════════════════════════════════════════", delay: 1100 },
  { text: "  THE PATRICK PROTOCOL v6.0", delay: 1200 },
  { text: "  Full-Stack Engineering Interface", delay: 1300 },
  { text: "═══════════════════════════════════════════", delay: 1400 },
  { text: "", delay: 1500 },
  { text: "USER: PATRICK_UBONG_KINGSLEY", delay: 1600 },
  { text: "PASS: ****************", delay: 1700 },
  { text: "", delay: 1800 },
  { text: "Authenticating...", delay: 1900 },
] as const;
