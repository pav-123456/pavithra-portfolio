export interface SkillBar {
  name: string
  level: number
  category: 'frontend' | 'backend' | 'database' | 'ai-tools'
  tag: string
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'database' | 'ai-tools' | 'programming' | 'competencies'
  title: string
  subtitle: string
  icon: 'code' | 'layout' | 'server' | 'database' | 'sparkles' | 'terminal'
  items: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  badge: string
  accent: 'emerald' | 'amber'
  highlights: string[]
  stack: string[]
}

export interface ProjectItem {
  id: string
  title: string
  tagline: string
  category: 'fullstack' | 'frontend' | 'ai'
  categoryLabel: string
  period: string
  featured?: boolean
  githubUrl: string
  accentGradient: string
  iconType: 'interview' | 'agriculture' | 'ecommerce'
  summary: string
  architectureHighlights: string[]
  stack: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
  scoreLabel: string
  scoreValue: string
  details: string
}

export interface CertificationItem {
  title: string
  issuer: string
  date: string
  badge: string
}

export const PROFILE = {
  name: 'Pavithra Acharya',
  initials: 'PA',
  avatarUrl: '/profile.jpg',
  headline: 'Software Engineer · Web Developer · Full Stack MERN',
  typingPhrases: [
    'Software Engineer.',
    'Web Developer & Full Stack MERN Developer.',
    'Final-year B.Tech CSE Student (8.83 CGPA).',
    'AI & RESTful API Integrator.',
  ],
  summary:
    'Final-year B.Tech Computer Science student (CGPA 8.83), Software Engineer, and Web Developer with two internships across full stack web development, REST APIs, databases and AI/LLM integration. Built an AI-powered Smart Interview Platform on the MERN stack, with Postman testing, debugging and Git/GitHub Agile teamwork.',
  aboutExtended:
    'Passionate about turning real-world problems into reliable software — from designing normalized SQL & MongoDB schemas and clean RESTful microservices to crafting responsive React and Tailwind CSS interfaces. Currently seeking Software Engineer, Web Developer, or Full Stack Developer roles where I can contribute from day one.',
  location: 'Udyavara, Udupi, Karnataka',
  email: 'acharyapavithra24@gmail.com',
  phone: '+91 8197042478',
  phoneRaw: '+918197042478',
  githubUrl: 'https://github.com/pav-123456',
  githubHandle: 'github.com/pav-123456',
  linkedinUrl: 'https://www.linkedin.com/in/pavithra-acharya-1bb6b0329',
  linkedinHandle: 'linkedin.com/in/pavithra-acharya-1bb6b0329',
  stats: [
    { value: 8.83, decimals: 2, suffix: '', label: 'B.Tech CGPA' },
    { value: 2, decimals: 0, suffix: '', label: 'Internships' },
    { value: 3, decimals: 0, suffix: '', label: 'Projects' },
    { value: 4, decimals: 0, suffix: '+', label: 'Certifications' },
  ],
}

export const SOFT_SKILLS = [
  'Communication',
  'Teamwork',
  'Problem Solving',
  'Fast Learner',
  'Adaptability',
  'Confidence',
  'Creativity',
]

export const LANGUAGES = ['English', 'Kannada', 'Tulu']

export const INTERESTS = ['Dancing', 'Yakshagana Artist', 'Travelling']

export const SKILL_BARS: SkillBar[] = [
  { name: 'React.js & Responsive UI', level: 90, category: 'frontend', tag: 'Frontend' },
  { name: 'JavaScript (ES6+) & TypeScript', level: 90, category: 'frontend', tag: 'Language' },
  { name: 'Node.js & Express.js', level: 85, category: 'backend', tag: 'Backend' },
  { name: 'RESTful APIs & Microservices', level: 85, category: 'backend', tag: 'Architecture' },
  { name: 'Tailwind CSS & Bootstrap', level: 88, category: 'frontend', tag: 'Styling' },
  { name: 'MongoDB & MySQL / SQL', level: 84, category: 'database', tag: 'Databases' },
  { name: 'AI / LLM API Integration', level: 82, category: 'ai-tools', tag: 'AI' },
  { name: 'Python & Java', level: 78, category: 'backend', tag: 'Programming' },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & markup',
    icon: 'code',
    items: ['Python', 'Java', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern reactive interfaces',
    icon: 'layout',
    items: ['React.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design', 'UI Development'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Scalable server architecture',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'API Integration', 'MVC Architecture', 'Microservices', 'JSON'],
  },
  {
    id: 'database',
    title: 'Databases & Data',
    subtitle: 'Structured & NoSQL storage',
    icon: 'database',
    items: ['MongoDB', 'MySQL', 'SQL', 'Database Design', 'Data Management', 'CRUD Operations', 'DBMS'],
  },
  {
    id: 'ai-tools',
    title: 'AI, Testing & Tools',
    subtitle: 'Workflow & verification',
    icon: 'sparkles',
    items: ['AI/LLM API Integration', 'API Testing', 'Postman', 'Git', 'GitHub', 'VS Code', 'npm', 'Linux CLI'],
  },
  {
    id: 'competencies',
    title: 'Core Competencies',
    subtitle: 'Engineering practices',
    icon: 'terminal',
    items: ['Full Stack Development', 'Software Development', 'SDLC', 'OOP', 'Problem Solving', 'Agile / Scrum'],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'MAHE-ISAC Centre of Excellence for Cybersecurity',
    location: 'Manipal',
    period: 'Jun 2026 – Jul 2026',
    badge: 'Internship',
    accent: 'emerald',
    highlights: [
      'Built an AI-powered Smart Interview Platform in an Agile team using the MERN stack (MongoDB, Express.js, React.js, Node.js).',
      'Developed responsive React.js interfaces and integrated RESTful APIs for seamless frontend-backend communication.',
      'Tested endpoints thoroughly with Postman, debugged production issues, and managed version control with Git and GitHub.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Postman', 'Git'],
  },
  {
    role: 'Web Development Intern',
    company: 'Elevate Labs',
    location: 'Remote / Hybrid',
    period: 'May 2025 – Jun 2025',
    badge: 'Internship',
    accent: 'amber',
    highlights: [
      'Built responsive web pages and reusable interactive UI components using HTML5, CSS3, and modern JavaScript.',
      'Integrated backend REST APIs and improved website load time, accessibility, and overall usability.',
      'Collaborated closely with teammates across sprints to deliver project modules on schedule.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Responsive UI'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-interview-platform',
    title: 'Smart Interview Platform',
    tagline: 'AI-powered mock interview & performance analytics suite',
    category: 'ai',
    categoryLabel: 'MERN + AI',
    period: '2026',
    featured: true,
    githubUrl: 'https://github.com/pav-123456/smart-interview-platform',
    accentGradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconType: 'interview',
    summary:
      'Built an AI-powered mock interview web application on the MERN stack that dynamically generates technical and HR interview questions, evaluates candidate responses, and tracks performance growth over time.',
    architectureHighlights: [
      'Dynamic technical & HR question generation powered by AI/LLM API integration',
      'Automated answer evaluation with structured, personalised feedback reports',
      'MongoDB persistence for session history, scores, and longitudinal performance tracking',
      'RESTful Express.js backend tested via Postman with responsive React.js UI',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AI/LLM API', 'REST APIs'],
  },
  {
    id: 'smart-agriculture-system',
    title: 'Smart Agriculture & Crop Monitoring System',
    tagline: 'Database-driven agricultural & crop management platform',
    category: 'fullstack',
    categoryLabel: 'Full Stack + SQL',
    period: '2025',
    featured: true,
    githubUrl: 'https://github.com/pav-123456/smart-agriculture-system',
    accentGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconType: 'agriculture',
    summary:
      'Developed a database-driven system to manage crop cycles, soil/field metrics, and agricultural data with full SQL CRUD operations and a clean, user-friendly monitoring dashboard.',
    architectureHighlights: [
      'Normalized MySQL relational schema designed for crops, schedules, and field records',
      'Complete CRUD workflows backed by structured SQL queries and validation',
      'Intuitive, responsive frontend built with HTML5, CSS3, and JavaScript for real-time crop tracking',
      'Clean separation of data records for quick search, updates, and monitoring insights',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'MySQL', 'SQL', 'CRUD'],
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    tagline: 'Modern responsive storefront with dynamic filtering & cart state',
    category: 'frontend',
    categoryLabel: 'React + Tailwind',
    period: '2025',
    featured: true,
    githubUrl: 'https://github.com/pav-123456/ecommerce-platform',
    accentGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconType: 'ecommerce',
    summary:
      'Responsive e-commerce web application crafted with React and Tailwind CSS featuring product catalog browsing, instant search, multi-criteria filtering, interactive shopping cart, and modular UI components.',
    architectureHighlights: [
      'Component-driven React architecture with custom hooks for cart and filter state',
      'Instant search, category/price filtering, and smooth responsive product grids',
      'Persistent cart management with live subtotal, quantity updates, and checkout flow',
      'Mobile-first Tailwind CSS layout optimized for fast rendering across devices',
    ],
    stack: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'React Hooks', 'Responsive UI'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Srinivas University Institute of Engineering & Technology',
    location: 'Mangalore',
    period: '2023 – 2027',
    scoreLabel: 'CGPA (through 6th Sem)',
    scoreValue: '8.83',
    details: 'Focused on Full Stack Web Development, DBMS, Software Engineering, OOP, and Microservices.',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: "St. Cecily's PU College",
    location: 'Udupi',
    period: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '80.6%',
    details: 'Completed Pre-University studies with strong fundamentals in Mathematics and Science.',
  },
  {
    degree: 'SSLC (10th Standard)',
    institution: 'Govt PU College for Girls',
    location: 'Udupi',
    period: '2021',
    scoreLabel: 'Percentage',
    scoreValue: '77.4%',
    details: 'Secondary School Leaving Certificate with distinction in core academic subjects.',
  },
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Microservices Architecture and Implementation',
    issuer: 'IBM Career Education Program',
    date: 'Sep 2026',
    badge: 'Architecture',
  },
  {
    title: 'Project Management Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 2026',
    badge: 'Management',
  },
  {
    title: 'JavaScript Programming Certification',
    issuer: 'Programming Credential',
    date: 'Verified',
    badge: 'Language',
  },
  {
    title: 'Python Programming Certification',
    issuer: 'Programming Credential',
    date: 'Verified',
    badge: 'Language',
  },
  {
    title: 'Web Development Internship Certificate',
    issuer: 'Elevate Labs',
    date: 'Jun 2025',
    badge: 'Web Dev',
  },
]
