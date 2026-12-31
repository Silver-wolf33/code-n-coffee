// One object per project = one card on the home page + one page at
// /projects/<slug>.
//
// Anything left empty ('' , [] or null) is shown on the case-study page as
// "To be added", so nothing is ever invented. Fill fields in as you go.

const PLACEHOLDER_IMAGE = '/images/projects/placeholder.svg';

export const projects = [
  {
    slug: 'campusconnect',
    title: 'CampusConnect',
    category: 'University Student Talent & Complaint Management Platform',
    description:
      "A platform designed to connect university students' skills with campus problems, allowing students to contribute practical solutions to university-related challenges.",
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite'],
    status: 'Live',
    liveUrl: 'https://campusconnect-or42.onrender.com',
    githubUrl: 'https://github.com/Silver-wolf33/Campus-connect.git',
    cover: '/images/projects/campusconnect/cover.webp',
    // The CampusConnect page has its own content file: data/campusconnect.js
    caseStudy: {
      overview:
        "CampusConnect is a platform designed to connect university students' skills with campus problems.",
      problem: '',
      goals: ["Connect students' skills with campus problems.", 'Let students contribute practical solutions to university-related challenges.'],
      role: '',
      process: '',
      architecture: '',
      features: [],
      techReasons: [], // [{ name: 'SQLite', reason: '...' }]
      challenges: [], // [{ challenge: '...', solution: '...' }]
      screenshots: [{ src: null, alt: 'CampusConnect screenshot', caption: 'Browser view' }],
      videoUrl: null, // e.g. '/images/projects/demo.mp4'
      learned: '',
      future: [],
    },
  },
  {
    slug: 'hall-dining-management-system',
    title: 'Hall Dining Management System',
    category: 'University Hall Dining Management',
    description:
      'A university hall dining management solution focused on meal tracking, dining management, and market accounting, with future AI/ML integration planned.',
    technologies: ['Python', 'Object-Oriented Programming'],
    status: 'Planned / In Development', // update to match real progress before launch
    liveUrl: null,
    githubUrl: null,
    cover: PLACEHOLDER_IMAGE,
    caseStudy: {
      overview:
        'A university hall dining management solution focused on meal tracking, dining management and market accounting.',
      problem: '',
      goals: ['Support meal tracking.', 'Support dining management.', 'Support market accounting.'],
      role: '',
      process: '',
      architecture: '',
      features: [],
      techReasons: [],
      challenges: [],
      screenshots: [{ src: null, alt: 'Hall Dining Management System screenshot', caption: 'Application view' }],
      videoUrl: null,
      learned: '',
      future: ['Web frontend', 'Data analysis', 'AI/ML integration'],
    },
  },
];

export const findProject = (slug) => projects.find((project) => project.slug === slug);
