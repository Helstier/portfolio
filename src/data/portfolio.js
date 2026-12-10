// Everything you want to change lives in this file.
// Empty strings ('') are hidden from the page automatically.

const email = 'jtalcantara@student.apc.edu.ph'
const githubUser = 'Helstier'
const linkedin = '' // e.g. 'https://www.linkedin.com/in/your-handle'

export const profile = {
  name: 'Jan Rain T. Alcantara',
  shortName: 'Jan Rain',
  initials: 'JR',
  role: 'BSIT Student · Web Developer',
  tagline: 'I build clean, responsive web apps and design interfaces around real user feedback.',
  location: 'Metro Manila, Philippines',
  email,
  githubUser,
  about: [
    "I'm a BS Information Technology student at Asia Pacific College who likes turning ideas into working products, from the first wireframe to a deployed site.",
    'My recent work covers user-centered design (personas, usability testing, iterations) and front-end development with React, Tailwind CSS and Bootstrap. I also lead the APC Microsoft Community as its president.',
  ],
  facts: [
    { id: 'edu', label: 'Education', value: 'BS Information Technology, Asia Pacific College' },
    { id: 'loc', label: 'Location', value: 'Metro Manila, Philippines' },
    { id: 'focus', label: 'Focus', value: 'Front-end development and UI/UX' },
  ],
  socials: [
    { id: 'github', label: 'GitHub', href: `https://github.com/${githubUser}` },
    { id: 'linkedin', label: 'LinkedIn', href: linkedin },
    { id: 'email', label: 'Email', href: `mailto:${email}` },
  ].filter((s) => s.href !== ''),
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

export const skills = [
  { id: 'frontend', title: 'Front-end', icon: 'code', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { id: 'backend', title: 'Languages & Data', icon: 'database', items: ['Java', 'Python', 'MySQL', 'OutSystems 11'] },
  { id: 'cloud', title: 'Cloud & Networking', icon: 'cloud', items: ['AWS', 'Azure', 'Cisco Packet Tracer'] },
  { id: 'design', title: 'Design', icon: 'palette', items: ['Figma', 'Canva', 'User personas', 'Usability testing'] },
  { id: 'tools', title: 'Tools', icon: 'terminal', items: ['Git & GitHub', 'Linux CLI', 'VS Code', 'Vite'] },
  { id: 'embedded', title: 'Embedded', icon: 'cpu', items: ['Arduino (C++)'] },
]

export const timeline = [
  {
    id: 'msc',
    kind: 'work',
    title: 'President',
    org: 'APC Microsoft Community (APC-MSC)',
    period: 'Present',
    points: [
      'Lead the organization and its officers.',
      'Plan community events and partnerships with industry groups.',
    ],
  },
  {
    id: 'apc',
    kind: 'education',
    title: 'BS Information Technology',
    org: 'Asia Pacific College',
    period: 'In progress',
    points: [
      'Coursework in web programming, UI/UX design, databases and networking.',
      'Built the projects shown below as part of class activities.',
    ],
  },
]

export const projects = [
  {
    id: 'nexus-react',
    title: 'The Industry Nexus (React)',
    category: 'React',
    summary: 'A component-based rebuild of my USERDES project with student and company dashboards.',
    description:
      'A platform concept that connects university student teams with startup clients. The React version turns my static wireframes into an interactive app with two roles, each with its own dashboard and navigation.',
    features: [
      'Role-based login (student or company) with form validation',
      'Project search, category filter and bookmarks using useState',
      'Post-a-brief modal that adds new briefs to shared state',
      'Chat interface, settings form and responsive sidebar layout',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Hooks'],
    repo: 'https://github.com/Helstier/nexus-react',
    live: '',
    cover: 'NX',
    accent: 'from-emerald-500 to-emerald-900',
  },
  {
    id: 'nexus-bootstrap',
    title: 'The Industry Nexus (Bootstrap)',
    category: 'HTML/CSS',
    summary: 'The same design built as a multi-page Bootstrap 5 site with dashboards.',
    description:
      'My first implementation of the USERDES wireframes: a landing page, a dual-role login, and student and company dashboards, each with its own sidebar pages.',
    features: [
      '14 Bootstrap components, including navbar, carousel, accordion, modal and offcanvas',
      'Responsive layout using Bootstrap utilities and the grid',
      'Vanilla JavaScript for filtering, validation, chat and toasts',
    ],
    tags: ['HTML5', 'Bootstrap 5', 'JavaScript'],
    repo: '',
    live: '',
    cover: 'BS',
    accent: 'from-violet-500 to-violet-900',
  },
  {
    id: 'expense-tracker',
    title: 'Mini Expense Tracker',
    category: 'JavaScript',
    summary: 'A vanilla JavaScript app that tracks daily expenses in pesos.',
    description:
      'A two-file app built to practice modern JavaScript: functions, the spread operator, destructuring and array methods.',
    features: [
      'Adds expenses with the spread operator instead of push()',
      'Filters by category with .filter(), renders with .map(), totals with .reduce()',
      'Rejects empty titles and zero or negative amounts with on-page errors',
      'Spending-by-category breakdown bars',
    ],
    tags: ['JavaScript', 'ES6', 'HTML5', 'CSS3'],
    repo: '',
    live: '',
    cover: '₱',
    accent: 'from-amber-500 to-amber-800',
  },
  {
    id: 'nexus-userdes',
    title: 'Industry Nexus: UX Case Study',
    category: 'UI/UX',
    summary: 'User persona, wireframes and two usability-test iterations.',
    description:
      'The design process behind The Industry Nexus. I defined a persona and problem statement, then ran two rounds of usability testing and revised the design after each round.',
    features: [
      'Persona and problem statement for an experienced second-degree student',
      'Iteration 1 fixes: separate student and company sign-up, plainer wording, less visual clutter',
      'Iteration 2 fixes: higher-contrast green accents, notification center, bookmarks',
      'Returning tester rated goal clarity 3.0 → 4.7 out of 5 between iterations',
    ],
    tags: ['Canva', 'User Persona', 'Usability Testing', 'Iteration'],
    repo: '',
    live: 'https://eportfolioinmathematics.my.canva.site/the-industry-nexus',
    cover: 'UX',
    accent: 'from-sky-500 to-sky-900',
  },
]
