export const profile = {
  brand: "Code 'n Coffee",
  name: 'Sarwar Hossen',
  title: 'Software Developer',
  tagline: 'Building ideas into practical solutions.',
  location: 'Bangladesh',
  email: 'hossensarwar7@gmail.com',
  githubUsername: 'Silver-wolf33',

  // Profile photo: put your file in client/public/images/ and write its path
  // here, e.g. '/images/my-photo.jpg'. While this is null a placeholder shows.
  photo: null,
  photoPlaceholder: '/images/profile-placeholder.png',

  hero: {
    greeting: "// Hello, World! I'm",
    name: 'Sarwar',
    lastName: 'Hossen',
    // Typed one after another in the home page header.
    roles: ['Software Developer', 'Researcher', 'AI/ML Enthusiast'],
    intro: 'I love building things, solving problems, and learning something new along the way.',
    exploring: '// Currently exploring AI & Machine Learning.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'Start a Conversation',
    // Small labels floating over the 3D visual.
    chips: [
      { title: 'Foundations', text: 'DSA · OOP' },
      { title: 'Exploring', text: 'Python · AI/ML' },
    ],
  },

  // Portrait in the home page header. A transparent PNG or WebP works best.
  heroPhoto: '/images/hero-portrait.webp',
};
