export const PROFILE = {
  name: 'Kislay Prasad',
  brand: 'KISLAY.DEV',
  initials: 'KP',
  avatar: '/images/kislay-avatar.jpg',
  portrait: '/images/kislay-profile.jpg',
  eyebrow: "HELLO, I'M KISLAY PRASAD",
  heroStatement: 'Building software. Exploring AI. Solving real problems.',
  headline: 'Java Full Stack Developer | Software Engineer | AI & Computer Vision Enthusiast',
  heroTags: ['Java', 'Spring Boot', 'React.js', 'SQL', 'YOLOv8'],
  location: 'Bengaluru, India',
  status: 'Actively seeking opportunities',
  targetRoles: 'Software Development & Java Full Stack Development (Entry-Level)',
  email: 'kislayprasad24@gmail.com',
  phone: '+91 9122537699',
  github: {
    label: 'Kislay854',
    url: 'https://github.com/Kislay854',
  },
  linkedin: {
    label: 'Kislay Prasad',
    url: 'https://www.linkedin.com/in/kislay-prasad/',
  },
  heroSummary:
    'Computer Science & Information Technology graduate specializing in Java-based development, scalable web applications, and AI-driven computer vision solutions.',
  aboutParagraphs: [
    "I'm a Computer Science and Information Technology graduate from the University of Engineering & Management, Kolkata.",
    'I specialize in Java-based development and have an interest in building scalable web applications and exploring AI-driven solutions. My technical experience includes Java, Spring Boot, React.js, SQL, Python, OpenCV, and YOLOv8.',
    'During my internship at Bharat Coking Coal Limited (BCCL), I gained exposure to database management, SQL, data manipulation, and Power BI.',
    'I enjoy solving challenging problems, learning emerging technologies, and building applications that solve real-world problems. Currently seeking entry-level opportunities in Software Development and Java Full Stack Development.',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Backend & Full Stack',
    subtitle: 'Core server-side & web application engineering',
    items: ['Java', 'Spring Boot', 'React.js', 'RESTful APIs', 'HTML5 & CSS3', 'JavaScript'],
  },
  {
    title: 'AI & Computer Vision',
    subtitle: 'Applied machine learning & visual inference',
    items: ['Python', 'OpenCV', 'YOLOv8', 'Computer Vision', 'Generative AI Workflows'],
  },
  {
    title: 'Data & Databases',
    subtitle: 'Relational modeling, querying & BI reporting',
    items: ['SQL', 'Database Management', 'Data Manipulation', 'Power BI'],
  },
  {
    title: 'Tools & Platforms',
    subtitle: 'Version control & deployment ecosystem',
    items: ['Git', 'GitHub', 'Vercel', 'VS Code'],
  },
];

/**
 * Project publishing statuses reflect current verification state.
 * Update `githubUrl` to individual repository URLs and `status` once verified.
 */
export const PROJECTS = [
  {
    id: 'civicfix',
    title: 'CivicFix',
    status: 'In Progress – verify current implementation',
    statusVariant: 'progress',
    description:
      'A civic issue reporting and tracking web application concept designed to help citizens log local infrastructure issues and follow resolution workflows.',
    image: '/images/projects/civicfix.jpg',
    techStack: ['Java', 'Spring Boot', 'React.js', 'SQL'],
    githubUrl: 'https://github.com/Kislay854',
  },
  {
    id: 'ai-image-generator',
    title: 'AI Image Generator',
    status: 'Verify completion',
    statusVariant: 'verify',
    description:
      'Web application exploring prompt-driven AI image synthesis with a clean dark-themed generation interface and downloadable outputs.',
    image: '/images/projects/ai-image-generator.jpg',
    techStack: ['React.js', 'Python', 'Generative AI', 'REST API'],
    githubUrl: 'https://github.com/Kislay854',
  },
  {
    id: 'yolov8-object-detection',
    title: 'YOLOv8 Object Detection',
    status: 'Verify completion',
    statusVariant: 'verify',
    description:
      'Computer vision pipeline built around YOLOv8 and OpenCV to detect, classify, and draw bounding boxes across visual feeds.',
    image: '/images/projects/yolov8-detection.jpg',
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'Computer Vision'],
    githubUrl: 'https://github.com/Kislay854',
  },
  {
    id: 'power-bi-dashboard',
    title: 'Power BI Dashboard',
    status: 'Verify completion',
    statusVariant: 'verify',
    description:
      'Interactive business intelligence dashboard transforming structured relational datasets into visual KPIs, trends, and operational insights.',
    image: '/images/projects/powerbi-dashboard.jpg',
    techStack: ['Power BI', 'SQL', 'Data Manipulation', 'Analytics'],
    githubUrl: 'https://github.com/Kislay854',
  },
  {
    id: 'ai-interview-prep',
    title: 'AI Interview Preparation System',
    status: 'Prototype / In Progress',
    statusVariant: 'prototype',
    description:
      'Early prototype exploring AI-assisted technical interview practice, structured question generation, and candidate response feedback.',
    image: '/images/projects/ai-interview-prep.jpg',
    techStack: ['Java', 'React.js', 'Python', 'AI Integration'],
    githubUrl: 'https://github.com/Kislay854',
  },
];

export const EXPERIENCE = [
  {
    role: 'Intern',
    organization: 'Bharat Coking Coal Limited (BCCL)',
    type: 'Industrial Internship',
    highlights: [
      'Gained hands-on exposure to enterprise database management and structured data workflows.',
      'Worked with SQL queries and data manipulation techniques to organize and prepare datasets.',
      'Explored Power BI for turning operational records into clear visual reports and dashboards.',
    ],
    skills: ['Database Management', 'SQL', 'Data Manipulation', 'Power BI'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology — Computer Science & Information Technology',
    institution: 'University of Engineering & Management, Kolkata',
    focus: 'Software Engineering, Java Development, Databases, and Artificial Intelligence',
    status: 'Graduate',
  },
];
