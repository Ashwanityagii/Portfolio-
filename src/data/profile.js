// Centralized profile configuration for Ashwani Tyagi.
// Update links, resume path, or individual project repository/demo URLs here.

export const PROFILE = {
  name: 'Ashwani Tyagi',
  firstName: 'ASHWANI',
  lastName: 'TYAGI',
  shortRole: 'Web Developer | 2nd-Year CSE Student (MERN Stack)',
  heroLeftCaption: 'Full-Stack MERN Developer',
  heroRightCaption: 'B.Tech CSE • R.K.G.I.T, Ghaziabad',
  badgeText: 'Ghaziabad, India • Open to Collaborations',
  location: 'Ghaziabad, India',
  portraitUrl: './ashwani-portrait.png',
  resumeUrl: './AshwaniTyagiresume.pdf',
  summary:
    'Motivated 2nd-year Computer Science Engineering student with hands-on experience building full-stack web applications using the MERN stack (MongoDB, Express.js, React, Node.js). Passionate about developing scalable, user-centric solutions through personal and academic projects, and eager to contribute to open-source communities and research initiatives.',
  socials: {
    github: 'https://github.com/Ashwanityagii',
    githubHandle: 'github.com/Ashwanityagii',
    linkedin: 'https://linkedin.com/in/ashwani-tyagi',
    email: 'tyagiashwani784@gmail.com',
    phoneHref: 'tel:+916395646185',
    phoneDisplay: '+91-6395646185',
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'mern-web',
    index: '01',
    title: 'MERN Stack & Web',
    subtitle: 'Full-stack interfaces & RESTful APIs',
    icon: 'Layers',
    colSpan: 'md:col-span-7',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
  },
  {
    id: 'languages-dsa',
    index: '02',
    title: 'Languages & DSA',
    subtitle: 'Core CS fundamentals & problem solving',
    icon: 'Code2',
    colSpan: 'md:col-span-5',
    skills: ['JavaScript', 'C', 'C++', 'Java', 'Data Structures & Algorithms'],
  },
  {
    id: 'db-git-cloud',
    index: '03',
    title: 'Databases, Git & Cloud',
    subtitle: 'Data persistence, version control & shipping',
    icon: 'Database',
    colSpan: 'md:col-span-5',
    skills: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Cloud Deployment'],
  },
  {
    id: 'soft-skills',
    index: '04',
    title: 'Soft Skills',
    subtitle: 'Collaboration, clarity & execution',
    icon: 'Sparkles',
    colSpan: 'md:col-span-7',
    skills: [
      'Analytical Thinking',
      'Problem-Solving',
      'Business Communication',
      'Presentation Skills',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'land-acquisition-portal',
    index: '01',
    title: 'National Land Acquisition Portal Workflow',
    category: 'GovTech • Full-Stack',
    description:
      'Full-stack workflow application designed to digitize and streamline land acquisition tracking and records.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    icon: 'Landmark',
    colSpan: 'lg:col-span-6',
    // TODO: Replace with the individual GitHub repo URL when ready
    githubUrl: 'https://github.com/Ashwanityagii',
    // TODO: Replace with the live deployment URL when deployed
    liveUrl: 'https://github.com/Ashwanityagii',
    liveLabel: 'Live Demo',
  },
  {
    id: 'workly-student-manager',
    index: '02',
    title: 'Workly – Student Workflow Manager',
    category: 'Productivity • Web App',
    description:
      'Productivity and task management web app built to help students organize academic workflows and deadlines.',
    tech: ['MERN Stack', 'REST API', 'State Management', 'Responsive UI'],
    icon: 'KanbanSquare',
    colSpan: 'lg:col-span-6',
    // TODO: Replace with the individual GitHub repo URL when ready
    githubUrl: 'https://github.com/Ashwanityagii',
    // TODO: Replace with the live deployment URL when deployed
    liveUrl: 'https://github.com/Ashwanityagii',
    liveLabel: 'Live Demo',
  },
  {
    id: 'alumify',
    index: '03',
    title: 'Alumify',
    category: 'Community • Networking',
    description:
      'Community networking platform connecting alumni with current students and faculty for mentorship and collaboration.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    icon: 'Users',
    colSpan: 'lg:col-span-4',
    // TODO: Replace with the individual GitHub repo URL when ready
    githubUrl: 'https://github.com/Ashwanityagii',
    // TODO: Replace with the live deployment URL when deployed
    liveUrl: 'https://github.com/Ashwanityagii',
    liveLabel: 'Live Demo',
  },
  {
    id: 'post-disaster-workflow',
    index: '04',
    title: 'Post-Disaster Management Workflow for Government',
    category: 'Civic Systems • Workflow',
    description:
      'Structured digital workflow system designed to coordinate government post-disaster relief and response operations.',
    tech: ['React.js', 'Express.js', 'MongoDB', 'Role Workflows'],
    icon: 'ShieldAlert',
    colSpan: 'lg:col-span-4',
    // TODO: Replace with the individual GitHub repo URL when ready
    githubUrl: 'https://github.com/Ashwanityagii',
    // TODO: Replace with the live deployment URL when deployed
    liveUrl: 'https://github.com/Ashwanityagii',
    liveLabel: 'Live Demo',
  },
  {
    id: 'simon-says-game',
    index: '05',
    title: 'Simon Says Game',
    category: 'Interactive • Frontend',
    description:
      'Interactive browser-based memory game built with HTML5, CSS3, and JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    icon: 'Gamepad2',
    colSpan: 'lg:col-span-4',
    // TODO: Replace with the individual GitHub repo URL when ready
    githubUrl: 'https://github.com/Ashwanityagii',
    // TODO: Replace with the live deployment URL when deployed
    liveUrl: 'https://github.com/Ashwanityagii',
    liveLabel: 'Live Demo',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech) – Computer Science Engineering',
    institution: 'Raj Kumar Goel Institute of Technology (R.K.G.I.T), Ghaziabad, India',
    duration: '2025 – 2029',
    status: 'Currently in 2nd Year',
    highlights: ['MERN Stack Development', 'Data Structures & Algorithms', 'Open-Source & Research'],
  },
];
