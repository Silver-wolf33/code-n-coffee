// Content of the CampusConnect case study (/projects/campusconnect).
// Title, subtitle, status, Live Site and Source Code links come from data/projects.js.

const shot = (file, title, alt) => ({ src: `/images/projects/campusconnect/${file}.webp`, title, alt });

// Slideshow order. All images are 4:3.
export const screenshots = [
  shot('student-dashboard', 'Student dashboard', 'Student dashboard with issue counts, published issues and quick actions'),
  shot('campus-issues', 'Campus issues', 'Campus issues list with status and skill filters'),
  shot('report-issue-form', 'Report an issue', 'Form for reporting a campus issue with category, location, impact and urgency'),
  shot('issue-details', 'Issue details', 'Details dialog of a reported Wi-Fi issue'),
  shot('my-contributions', 'My contributions', 'List of the student’s contribution requests'),
  shot('talent-profile', 'Talent profile', 'Talent profile form for skills and availability'),
  shot('account-settings', 'Account settings', 'Account details, appearance and session settings'),
  shot('sign-in', 'Student sign in', 'Student sign-in screen'),
  shot('student-sign-up', 'Student account access', 'Student account screen with sign in and create account tabs'),
  shot('admin-sign-up', 'Admin access', 'University admin sign-in screen using a Staff ID'),
  shot('password-recovery', 'Password recovery', 'Password reset screen using a recovery phrase'),
  shot('mobile-responsive', 'Mobile layout', 'The student dashboard on a phone, shown in three parts'),
];

export const thinking = [
  'CampusConnect is my first complete university project. Instead of building a traditional issue-reporting system, I wanted to create something different by connecting university problems with students’ skills and talents.',
  'The platform allows students to report campus issues, showcase their abilities, and contribute to solving problems. It aims to turn students into active contributors while helping universities utilize their internal talent more effectively.',
];

export const problem =
  'Universities have various campus problems, while students possess skills that could help solve them. However, there is often no structured platform connecting these problems with capable student contributors.';

export const goals = [
  'Connect campus problems with student skills.',
  'Encourage student participation in university development.',
  'Create opportunities for students to showcase their talents.',
  'Make campus issue management more collaborative and efficient.',
];

export const features = [
  ['Student & Admin Authentication', 'Separate registration and login experiences with role-based access.'],
  ['Campus Issue Reporting', 'Students can submit university-related problems.'],
  ['Issue Review & Approval', 'Administrators can review and manage submitted issues.'],
  ['Student Talent Profiles', 'Students can showcase their skills and abilities.'],
  ['Talent Directory', 'A centralized directory for discovering student contributors.'],
  ['Show Interest System', 'Students can express interest in contributing to reported campus issues.'],
  ['Dashboard', 'Overview of platform activities, contributions, and issue statistics.'],
  ['Student Account Management', 'Administrative management of student accounts.'],
  ['Guest Mode', 'Separate demo access for testing the student and admin experience.'],
];

// [icon key, name]. Icon keys are listed at the top of CampusConnect.jsx.
export const technologies = [
  { group: 'Frontend', items: [['html', 'HTML5'], ['css', 'CSS3'], ['js', 'Vanilla JavaScript']] },
  { group: 'Backend', items: [['node', 'Node.js'], ['api', 'REST API']] },
  { group: 'Database', items: [['sqlite', 'SQLite'], ['database', 'Node.js built-in SQLite support']] },
  {
    group: 'Other Tools & Concepts',
    items: [
      ['git', 'Git & GitHub'],
      ['rbac', 'Role-Based Access Control (RBAC)'],
      ['session', 'Session-Based Authentication'],
      ['hash', 'Password Hashing'],
      ['responsive', 'Responsive Web Design'],
      ['testing', 'Automated Testing'],
    ],
  },
];

export const timeline = {
  duration: '3 Weeks',
  detail: 'Planning, UI development, backend implementation, database integration, and testing.',
};

export const improvements = [
  ['payment', 'Integrated Payment System', 'Introduce a transparent reward and payment mechanism so students can receive compensation for completing approved tasks and contributing their skills.'],
  ['ai', 'AI Integration', 'Implement AI-powered issue classification, smart contributor matching, skill-based recommendations, and automated issue prioritization.'],
  ['industry', 'Industry-Level Expansion', 'Extend the platform beyond universities to companies, organizations, and industries, allowing them to report operational problems and connect with capable contributors.'],
  ['projects', 'Advanced Project Management', 'Introduce task assignment, progress tracking, deadlines, team collaboration, and completion verification.'],
  ['reputation', 'Reputation & Recognition System', 'Build a contribution-based rating and achievement system to recognize active and skilled contributors.'],
  ['ecosystem', 'Scalable Ecosystem', 'Develop a flexible architecture that can support multiple universities, organizations, and independent communities.'],
];

export const vision =
  '“The ultimate vision is to transform CampusConnect from a university project into a broader platform where problems meet people, skills create opportunities, and collaboration drives solutions.”';
