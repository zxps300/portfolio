import {
  Braces, Coffee, Globe, FileCode2, Palette, Layers, GitBranch, Code2, Flame, Smartphone,
  Database, Network, Headset, Puzzle, Server, PenTool, Lightbulb, LayoutDashboard,
  FileText, ClipboardCheck, BarChart3, Users, Compass, Target, GraduationCap, Sparkles,
  Atom, Shapes, Wrench, Boxes,
} from 'lucide-react'

/* ============================================================
   PORTFOLIO CONTENT — edit this file to update the whole site.
   Items marked "PLACEHOLDER" / "CONFIRM" should be checked or replaced.
   ============================================================ */

export const profile = {
  name: 'Bryan Lee J. Sugue',
  shortName: 'Bryan Lee',
  tagline: 'Turning ideas into practical, reliable software.',
  roles: [
    'Computer Science Graduate',
    'Software Developer',
    'Web & System Developer',
    'Technology Enthusiast',
  ],
  heroIntro:
    'I’m Bryan Lee J. Sugue, a Computer Science Graduate passionate about software development, web technologies, and building solutions that make a difference.',
  degree: 'Bachelor of Science in Computer Science',
  school: 'Bohol Island State University – Balilihan Campus',
  // PLACEHOLDER: put your photo in /public (e.g. /public/profile.jpg) and set photo: '/profile.jpg'
  photo: '/profile.jpg',
}

export const contact = {
  email: 'sugueb5@gmail.com',
  phone: '+639562000819',
}

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/zxps300/' },
  // Add these back when you have the links:
  // { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-name' },
  // { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/your.profile' },
  { id: 'email', label: 'Email', href: `mailto:${contact.email}` },
  { id: 'phone', label: 'Phone', href: `tel:${contact.phone}` }
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I am a Computer Science graduate with a passion for technology and software development. My interests include web application development, system architecture, database management, UI/UX design, and problem-solving.',
    'I enjoy learning new technologies, exploring creative approaches to technical challenges, and developing applications that provide practical value to users.',
    'I believe that great software is not just about writing code; it is about understanding problems and creating solutions that are functional, reliable, and easy to use.',
  ],
  highlights: [
    {
      icon: GraduationCap,
      title: 'Education',
      text: 'Bachelor of Science in Computer Science — Bohol Island State University, Balilihan Campus. Graduate.',
    },
    {
      icon: Code2,
      title: 'Technical Interests',
      text: 'Web application development, system architecture, database management, and UI/UX design.',
    },
    {
      icon: Compass,
      title: 'Approach',
      text: 'Understand the problem first, then build solutions that are functional, reliable, and easy to use.',
    },
    {
      icon: Target,
      title: 'Career Direction',
      text: 'Contributing to meaningful software projects while continuously growing as a technology professional.',
    },
  ],
}

export const careerObjective =
  'I aim to contribute my technical knowledge, creativity, and problem-solving abilities to develop reliable and innovative software solutions while continuously growing as a technology professional.'

export const skillGroups = [
  {
    title: 'Programming',
    description: 'Languages I build with',
    skills: [
      { name: 'PHP', icon: Server },
      { name: 'Java', icon: Coffee },
      { name: 'JavaScript', icon: Braces },
      { name: 'HTML', icon: Globe },
      { name: 'CSS', icon: Palette },
    ],
  },
  {
    title: 'Frameworks & Technologies',
    description: 'What I build on',
    skills: [
      { name: 'Laravel', icon: Layers },
      { name: 'React', icon: Atom },
      { name: 'Firebase', icon: Flame },
      { name: 'MySQL', icon: Database },
      { name: 'Git & GitHub', icon: GitBranch },
    ],
  },
  {
    title: 'Development Tools',
    description: 'Where the work happens',
    skills: [
      { name: 'Android Studio', icon: Smartphone },
      { name: 'Visual Studio Code', icon: FileCode2 },
      { name: 'Figma', icon: Shapes },
    ],
  },
  {
    title: 'Additional Skills',
    description: 'Beyond the code',
    skills: [
      { name: 'Database Management', icon: Boxes },
      { name: 'System Development', icon: Wrench },
      { name: 'Basic Networking', icon: Network },
      { name: 'Technical Troubleshooting', icon: Headset },
      { name: 'Problem Solving', icon: Puzzle },
    ],
  },
]

/* ---------- PROJECTS ----------
   Add / remove / reorder objects to update the showcase.
   - status: 'Completed' | 'Prototype' | 'Academic Project' | 'Concept'  (CONFIRM each one — shown as a badge)
   - problem / overview / features: text shown in the details panel.
   - image: cover image path in /public (e.g. '/projects/comoda-cover.jpg'). null = placeholder.
   - screenshots: array of image paths in /public. Empty = 3 placeholder tiles.
   - github / demo: URL, or null to hide the button.
   - hue: color theme of the placeholder thumbnail.
*/
export const projects = [
  {
    id: 'comoda',
    title: 'Comoda Restaurant Management System',
    type: 'Web Application',
    status: 'Academic Project', // CONFIRM
    description:
      'A web-based restaurant system featuring inventory management, sales monitoring, point-of-sale functionality, billing, digital receipts, and role-based access.',
    overview:
      'Comoda brings the day-to-day operations of a restaurant into one web-based system: stock, sales, ordering and billing, with access tailored to each staff role.',
    problem:
      'Restaurants that track inventory, sales and billing separately lose time and accuracy. Comoda centralizes these tasks in one place.',
    features: [
      'Inventory management',
      'Sales monitoring',
      'Point-of-sale functionality',
      'Billing and digital receipts',
      'Role-based access control',
    ],
    tech: ['PHP', 'Laravel', 'JavaScript', 'HTML', 'CSS'], // from GitHub language stats; CONFIRM (add MySQL if used)
    github: 'https://github.com/zxps300/comoda-management',
    demo: null,
    image: '/projects/comoda-pos.jpg',
    screenshots: [
      '/projects/comoda-pos.jpg',
      '/projects/comoda-sales.jpg',
      '/projects/comoda-dashboard.jpg',
      '/projects/comoda-menu.jpg',
      '/projects/comoda-staff.jpg',
      '/projects/comoda-ledger.jpg',
    ],
    hue: 225,
    icon: LayoutDashboard,
  },
  {
    id: 'drrer',
    title: 'Disaster Risk Reduction and Emergency Response (DRRER)',
    type: 'Mobile Application',
    status: 'Prototype', // CONFIRM
    description:
      'A mobile application designed to support disaster-prone communities through emergency alerts, preparedness guides, safety information, and an AI-powered assistance concept.',
    overview:
      'DRRER is a mobile app that puts alerts, preparedness guidance and safety information in the hands of people in disaster-prone areas.',
    problem:
      'Communities exposed to disasters need timely alerts and clear preparedness information they can reach quickly from their phones.',
    features: [
      'Emergency alerts',
      'Preparedness guides',
      'Safety information',
      'AI-powered assistance (concept)',
    ],
    tech: ['Java', 'Android Studio', 'Firebase'], // CONFIRM stack
    github: null, // PLACEHOLDER
    demo: null,
    image: null,
    screenshots: [],
    hue: 265,
    icon: Smartphone,
  },
  {
    id: 'soullink',
    title: 'SoulLink – Bible and Conversational Application',
    type: 'Android App',
    status: 'Concept', // CONFIRM
    description:
      'An Android application concept combining Bible reading and conversational features to create an engaging faith-based digital experience.',
    overview:
      'SoulLink explores how Bible reading and conversational features can come together in a single, engaging mobile experience.',
    problem:
      'Scripture reading apps are often one-directional. SoulLink explores a more interactive, conversational way to engage with faith content.',
    features: [
      'Bible reader with verse search & audio',
      'Conversational biblical guides (Abraham, Moses, Joshua)',
      'Favorites & personal verse notes',
      'User authentication & account management',
    ],
    tech: ['Java', 'Android Studio', 'Firebase'], // CONFIRM stack
    github: null,
    demo: null,
    image: null,
    screenshotLayout: 'portrait',
    screenshots: [
      '/projects/soullink-bible.jpg',
      '/projects/soullink-chat.jpg',
      '/projects/soullink-login.png',
    ],
    hue: 290,
    icon: Sparkles,
  },
  {
    id: 'classconnect',
    title: 'ClassConnect – Collaborative Learning Platform',
    type: 'Web Platform',
    status: 'Concept', // CONFIRM
    description:
      'An educational platform concept where students can share notes, access reviewers, and participate in collaborative question-and-answer discussions.',
    overview:
      'ClassConnect is a collaborative learning platform where learners share notes, find reviewers, and help each other through Q&A discussions.',
    problem:
      'Study materials and answers are scattered across chats and files. ClassConnect gathers them in one collaborative space.',
    features: ['Shared notes', 'Reviewer access', 'Collaborative Q&A discussions'],
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'CSS'], // CONFIRM stack
    github: null,
    demo: null,
    image: null,
    screenshots: [],
    hue: 200,
    icon: Users,
  },
  {
    id: 'dailytrack',
    title: 'DailyTrack',
    type: 'Mobile App & PWA',
    status: 'Completed', // CONFIRM
    description:
      'An offline-first personal tracker for workouts, steps, daily chores, nutrition basics, and body progress, with Supabase authentication and realtime sync.',
    overview:
      'DailyTrack runs as a native mobile app and an installable web app. Everything is saved on the device first and syncs automatically across devices when back online.',
    problem:
      'Daily habit and fitness tracking often breaks down without a reliable connection. DailyTrack works fully offline and syncs when connectivity returns.',
    features: [
      'Sign up / sign in with Supabase Auth',
      'Realtime sync across devices',
      'Offline-first with a sync queue',
      'Daily dashboard with streaks and completion ring',
      'Workout, nutrition and chore tracking',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    github: 'https://github.com/zxps300/dailytrack',
    demo: null,
    image: null,
    screenshotLayout: 'portrait',
    screenshots: [
      '/projects/dailytrack-home.jpg',
      '/projects/dailytrack-workout.jpg',
      '/projects/dailytrack-progress.jpg',
      '/projects/dailytrack-steps.jpg',
      '/projects/dailytrack-chores.jpg',
    ],
    hue: 160,
    icon: Smartphone,
  },
  {
    id: 'btc-fund-tracker',
    title: 'BTC Youth Fund Tracker',
    type: 'Web Application',
    status: 'Completed', // CONFIRM
    description:
      'A web-based fund tracker for monitoring BTC Youth ministry funds—income, expenses, event budgets, member contributions, and reports with Supabase cloud sync.',
    overview:
      'A PIN-protected web app and PWA for managing ministry finances: monthly sheets, transaction ledgers, event budgets, member contributions, and Excel import/export, backed by Supabase.',
    problem:
      'Tracking organization funds across spreadsheets makes it hard to keep income, expenses, event budgets, and member contributions up to date. This app centralizes them in one dashboard.',
    features: [
      'Monthly sheets & dashboard summary',
      'Income & expense transaction ledger',
      'Event budgets & member contributions',
      'Excel import/export & printable reports',
      'Supabase cloud sync & PIN-protected access',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Supabase'],
    github: 'https://github.com/zxps300/financial-stats',
    demo: null,
    image: '/projects/btc-dashboard.jpg',
    screenshots: [
      '/projects/btc-dashboard.jpg',
      '/projects/btc-monthly.jpg',
      '/projects/btc-transactions.jpg',
    ],
    hue: 40,
    icon: BarChart3,
  },
]

/* ---------- EXPERIENCE ----------
   Add real entries here (newest first). Only include what is true.
   Entry shape: { kind, icon, label, title, place, period, points: [{icon, text}] }
   `place` and `period` are optional — set to null to hide.
*/
export const timeline = [
  {
    kind: 'experience',
    icon: ClipboardCheck,
    label: 'Experience',
    title: 'On-the-Job Training (OJT)',
    place: null, // PLACEHOLDER: organization name
    period: null, // PLACEHOLDER: dates
    points: [
      { icon: FileText, text: 'Data encoding and digital documentation' },
      { icon: ClipboardCheck, text: 'Quality assurance documentation support' },
      { icon: BarChart3, text: 'SWOT analysis and organizational documentation' },
      { icon: Headset, text: 'Administrative and technical assistance' },
    ],
  },
  {
    kind: 'education',
    icon: GraduationCap,
    label: 'Education',
    title: 'Bachelor of Science in Computer Science',
    place: 'Bohol Island State University – Balilihan Campus',
    period: 'Graduate',
    points: [],
  },
]

export const services = [
  { icon: Globe, title: 'Web Development', text: 'Responsive, accessible websites and web apps built with modern tooling.' },
  { icon: Server, title: 'System Development', text: 'Business and management systems with clear workflows and role-based access.' },
  { icon: PenTool, title: 'UI/UX Design', text: 'Intuitive, user-centered interfaces designed around real needs.' },
  { icon: Database, title: 'Database Management', text: 'Structured data design, organization, and maintenance.' },
  { icon: Headset, title: 'Technical Support', text: 'Practical troubleshooting and assistance for everyday IT needs.' },
  { icon: Lightbulb, title: 'IT Solutions', text: 'Turning ideas and problems into practical, working digital solutions.' },
]
