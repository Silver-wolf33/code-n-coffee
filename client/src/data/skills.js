// Skill categories (tabs) and their cards.
// "icon" must be a name from components/shared/TechIcon.jsx (unknown names get
// a generic code icon). "level" is optional: use it only to say what you are
// still learning. No percentages.

export const skillCategories = [
  {
    id: 'programming',
    label: 'Programming',
    skills: [
      { name: 'C', icon: 'c', description: 'General-purpose language close to the hardware.' },
      { name: 'C++', icon: 'cpp', description: 'General-purpose language, well suited to data structures and algorithms.' },
      { name: 'Java', icon: 'java', description: 'Object-oriented language that runs on the Java Virtual Machine.' },
      { name: 'Python', icon: 'python', description: 'Readable general-purpose language, widely used in data and AI.', level: 'Currently Learning' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'HTML5', icon: 'html', description: 'Semantic structure for web pages.' },
      { name: 'CSS3', icon: 'css', description: 'Layout, styling and responsive design.' },
      { name: 'JavaScript', icon: 'javascript', description: 'Interactivity and logic in the browser.' },
      { name: 'React', icon: 'react', description: 'Component-based user interfaces.', level: 'Learning · MERN' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'PHP', icon: 'php', description: 'Server-side scripting language for web applications.' },
      { name: 'Node.js', icon: 'node', description: 'JavaScript runtime for server-side applications.' },
      { name: 'Express.js', icon: 'express', description: 'Minimal web framework for building APIs on Node.js.' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    skills: [
      { name: 'MySQL', icon: 'mysql', description: 'Relational database queried with SQL.' },
      { name: 'SQLite', icon: 'sqlite', description: 'Lightweight, file-based SQL database.' },
      { name: 'MongoDB', icon: 'mongodb', description: 'Document database used in the MERN stack.', level: 'Learning · MERN' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Other',
    skills: [
      { name: 'Git', icon: 'git', description: 'Version control for tracking changes.' },
      { name: 'GitHub', icon: 'github', description: 'Hosting and collaboration for Git repositories.' },
      { name: 'VS Code', icon: 'vscode', description: 'Code editor.' },
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    skills: [
      { name: 'AI/ML Fundamentals', icon: 'ai', description: 'Core ideas of artificial intelligence and machine learning.', level: 'Currently Learning' },
      { name: 'Python for AI/ML', icon: 'python', description: 'Using Python for machine learning work.', level: 'Currently Learning' },
    ],
  },
];
