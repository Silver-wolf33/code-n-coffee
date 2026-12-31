// Home page preview + the /about page.
//
// REVIEW ME: sections marked "draft: true" were written as starting points from
// your short profile. Edit them until they sound like you, then set draft to
// false (or set showDraftLabels to false to hide all labels).

import { highlights } from './highlights';

export const about = {
  showDraftLabels: true,

  // Short text on the home page. Wrap words in **double stars** to colour them.
  preview: [
    "I'm an **ICT student** passionate about **software development**, problem-solving, and exploring emerging technologies.",
    'With a strong foundation in programming, **Data Structures & Algorithms**, and **Object-Oriented Programming**, I enjoy building practical software solutions that address real-world problems. I have hands-on experience developing **web-based applications** and continuously seek opportunities to improve my technical skills.',
    "Currently, I'm expanding my knowledge of **Python and AI/ML** while exploring opportunities to grow as a software developer and contribute to meaningful projects.",
    "My projects include **CampusConnect**, a live platform connecting university students' skills with campus problems, and a **Hall Dining Management System** that is planned / in development.",
  ],

  traits: highlights.map((item) => item.title),

  careerGoal:
    'To grow as a skilled software developer, strengthen my problem-solving abilities, and explore AI/ML research while building impactful technology solutions.',

  // Full About page. Add, remove or reorder freely.
  sections: [
    {
      id: 'story',
      title: 'My Story',
      draft: true,
      paragraphs: [
        "I'm an ICT student in Bangladesh with a passion for software development, problem-solving and emerging technologies.",
        'My foundation is in programming, Data Structures & Algorithms and Object-Oriented Programming, and I have hands-on experience developing web-based applications.',
      ],
    },
    {
      id: 'problems',
      title: 'How I Approach Problems',
      draft: true,
      paragraphs: ['I like software that addresses a real need, so I try to understand the problem before choosing the tools.'],
      points: [
        'Describe the problem in plain words and who it affects.',
        'Break it into smaller parts that can be solved and checked one at a time.',
        'Start with the simplest working version, then improve it.',
      ],
    },
    {
      id: 'learning',
      title: 'How I Think and Learn',
      draft: true,
      paragraphs: [
        'I am curious and research-oriented: I like to understand why something works, not only how to use it.',
        'Right now I am expanding my knowledge of Python and AI/ML.',
      ],
    },
    {
      id: 'workflow',
      title: 'My Development Workflow',
      draft: true,
      points: [
        'Understand the requirement.',
        'Plan the data and the main screens or modules.',
        'Build in small steps and keep changes in Git.',
        'Test, fix and refine.',
        'Note what I learned for next time.',
      ],
    },
    {
      id: 'teamwork',
      title: 'What I Value in Teamwork and Collaboration',
      draft: true,
      points: [
        'Clear and honest communication.',
        'Readable work that teammates can pick up.',
        'Sharing knowledge and being open to feedback.',
      ],
    },
    {
      id: 'interests',
      title: 'Passion and Interests',
      draft: true,
      points: ['Software development', 'Problem-solving', 'Emerging technologies', 'AI and machine learning'],
    },
    {
      id: 'future',
      title: 'Current Focus and Future Goals',
      draft: true,
      paragraphs: [
        "Currently, I'm expanding my knowledge of Python and AI/ML while exploring opportunities to grow as a software developer and contribute to meaningful projects.",
        'My goal is to grow as a skilled software developer, strengthen my problem-solving abilities, and explore AI/ML research while building impactful technology solutions.',
      ],
    },
  ],
};
