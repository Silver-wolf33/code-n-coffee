// Turn sections on or off here. A hidden section also disappears from the
// navbar, footer and command palette automatically.
export const sections = {
  about: true,
  skills: true,
  education: true,
  projects: true,
  github: true,
  contact: true,
  research: true,
  journey: true,
  blog: true,
};

export const features = {
  commandPalette: true, // Ctrl + K / Cmd + K
};

// Navbar order. "section" matches a key above and the section id on the home page.
export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about', section: 'about' },
  { label: 'Skills', to: '/#skills', section: 'skills' },
  { label: 'Education', to: '/#education', section: 'education', navbar: false },
  { label: 'Projects', to: '/#projects', section: 'projects' },
  { label: 'GitHub', to: '/#github', section: 'github', navbar: false }, // footer and palette only
  { label: 'Contact', to: '/#contact', section: 'contact' },
];

export const visibleNavigation = navigation.filter((item) => !item.section || sections[item.section]);
