/**
 * Single source of truth for every piece of content on the site.
 * Components read from here — nothing renders hard-coded copy.
 */

/* ------------------------------------------------------------------ *
 * Identity
 * ------------------------------------------------------------------ */

export const identity = {
  first: 'Jack',
  last: 'Pritom Soren',
  role: 'Full-Stack Software Engineer',
  location: 'Dhaka, Bangladesh',
  resumeUrl:
    'https://drive.usercontent.google.com/u/0/uc?id=1bfN0q31juRxuzT7hsPZDsbgtRO-DWlUF&export=download',
  availability: 'Available for work',
  bio: 'Software Engineer specializing in Frontend Engineering with hands-on Full Stack Development experience, passionate about building scalable, high-performance, and AI-powered web applications using React.js, Next.js, Angular, Node.js, NestJS, Spring Boot, and TypeScript.',
};

/** Cycled in the hero rotator. */
export const roles = [
  'Software Engineer',
  'Full-Stack Engineer',
  'Problem Solver',
  'Content Creator',
];

/** Chips that orbit the hero portrait. */
export const floatingTechs = [
  { icon: '/nextjs-icon.svg', label: 'Next.js', x: '86%', y: '10%', i: 0 },
  { icon: '/angular-icon.svg', label: 'Angular', x: '10%', y: '8%', i: 1 },
  { icon: '/springboot-icon.svg', label: 'Spring Boot', x: '4%', y: '74%', i: 2 },
  { icon: '/ai-icon.svg', label: 'AI', x: '90%', y: '70%', i: 3 },
  { icon: '/nodejs-icon.svg', label: 'Node.js', x: '2%', y: '42%', i: 4 },
];

export const socials = [
  { href: 'https://github.com/jps27cse', icon: '/github-icon.svg', label: 'GitHub', cursor: 'Open GitHub' },
  { href: 'https://www.linkedin.com/in/jps27cse/', icon: '/linkedin-icon.svg', label: 'LinkedIn', cursor: 'Open LinkedIn' },
  { href: 'https://www.threads.net/@jps.27', icon: '/threads-app-icon.svg', label: 'Threads', cursor: 'Open Threads' },
  { href: 'https://www.youtube.com/@jps27', icon: '/youtube.svg', label: 'YouTube', cursor: 'Open YouTube' },
  { href: 'https://medium.com/@jackpritomsoren', icon: '/medium.svg', label: 'Medium', cursor: 'Open Medium' },
  { href: 'https://dev.to/jps27cse', icon: '/dev-to.svg', label: 'Dev.to', cursor: 'Open Dev.to' },
];

/* ------------------------------------------------------------------ *
 * Sections — drives nav, scrollspy and the § index rail
 * ------------------------------------------------------------------ */

export const sections = [
  { id: 'hero', label: 'Index', nav: null },
  { id: 'about', label: 'About', nav: 'About' },
  { id: 'work', label: 'Selected Work', nav: 'Work' },
  { id: 'experience', label: 'Experience', nav: null },
  { id: 'writing', label: 'Writing', nav: 'Writing' },
  { id: 'watch', label: 'Videos', nav: null },
  { id: 'research', label: 'Research', nav: null },
  { id: 'teaching', label: 'Courses', nav: 'Courses' },
  { id: 'memories', label: 'Memories', nav: null },
  { id: 'newsletter', label: 'Newsletter', nav: null },
  { id: 'contact', label: 'Contact', nav: 'Contact' },
];

export const navLinks = sections.filter((s) => s.nav).map((s) => ({ id: s.id, title: s.nav }));

/** § index shown in the navbar readout. */
export function sectionIndex(id) {
  const i = sections.findIndex((s) => s.id === id);
  if (i < 0) return null;
  return {
    current: String(i + 1).padStart(2, '0'),
    total: String(sections.length).padStart(2, '0'),
    label: sections[i].label,
  };
}

/* ------------------------------------------------------------------ *
 * Stack
 * ------------------------------------------------------------------ */

export const techStack = [
  { name: 'JavaScript', icon: 'js' },
  { name: 'TypeScript', icon: 'ts' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'Angular', icon: 'angular' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Express', icon: 'express' },
  { name: 'Spring Boot', icon: 'spring' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Prisma', icon: 'prisma' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'Postman', icon: 'postman' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
];

export const skillCategories = [
  { title: 'Expertise', skills: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Backend', skills: ['Node.js', 'NestJS', 'Express.js', 'Spring Boot', 'Supabase', 'Strapi'] },
  { title: 'Databases & ORM', skills: ['MongoDB', 'MySQL', 'Prisma', 'Mongoose', 'Vector Databases'] },
  { title: 'AI & LLM', skills: ['Generative AI', 'Prompt Engineering', 'RAG', 'Agentic AI', 'LLM Integration', 'AI Application Development'] },
  { title: 'Architecture', skills: ['Monolithic Architecture', 'Microservices', 'RESTful API Design'] },
  { title: 'Tools & DevOps', skills: ['Docker', 'Git', 'GitHub', 'Postman', 'Chrome DevTools'] },
  { title: 'AI Dev Tools', skills: ['Claude Code', 'Cursor', 'OpenCode', 'GitHub Copilot'] },
  { title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Java', 'C', 'C++'] },
  { title: 'Editors & IDEs', skills: ['VS Code', 'IntelliJ IDEA', 'WebStorm', 'Code Blocks', 'Visual Studio'] },
  { title: 'Integrations', skills: ['Stripe'] },
  { title: 'Problem Solving', skills: ['LeetCode (jps27CSE)', 'Codewars (jps27CSE)'] },
  { title: 'Soft Skills', skills: ['Teamwork', 'Leadership', 'Communication', 'Cross-functional Collaboration'] },
];

/* ------------------------------------------------------------------ *
 * Experience / Education / Certification
 * ------------------------------------------------------------------ */

export const experience = [
  {
    position: 'Independent Software Engineer',
    company: 'Remote',
    location: 'Bangladesh',
    period: '2024 - Present',
    current: true,
    achievements: [
      'Design and build full-stack web applications end to end — React, Next.js, Angular and TypeScript on the front, with Node.js, NestJS, Express, Spring Boot and Supabase behind it.',
      'Model persistence layers to fit the problem — relational and document stores, ORM and ODM access through Prisma and Mongoose, plus vector storage for retrieval workloads.',
      'Architect APIs and service boundaries — RESTful interface design across both monolithic and microservice topologies.',
      'Integrate LLMs into shipped products — prompt engineering, retrieval-augmented generation, agentic workflows and general LLM application development.',
      'Containerise and version everything — Docker-based local and deployment environments, with Git and GitHub for branching, review and release history.',
      'Choose tooling per problem rather than by habit — working across TypeScript, Java, C and C++, with an AI-assisted toolchain in Claude Code, Cursor and GitHub Copilot.',
      'Integrate third-party services and payment rails — Stripe checkout, plus Postman and Chrome DevTools for contract testing and performance profiling.',
    ],
  },
  {
    position: 'Software Engineer Trainee',
    company: 'Square Health Ltd.',
    location: 'Dhaka, Bangladesh',
    period: 'Mar 2024 - Jun 2024',
    current: false,
    achievements: [
      'Developed a map-based application using AngularJS to visualize doctors\u2019 prescription patterns across locations',
      'Collaborated with backend team using Spring Boot to integrate frontend and backend functionalities',
      'Implemented features for detailed location insights and search capabilities by division',
      'Analyzed requirements and provided functionalities for detailed prescription data visualization',
    ],
  },
];

export const education = [
  {
    degree: 'B.Sc in Computer Science and Engineering',
    institution: 'Bangladesh University of Business and Technology (BUBT)',
    location: 'Dhaka, Bangladesh',
    year: '2023',
  },
  {
    degree: 'Higher Secondary Certificate - Science',
    institution: 'Shahid Bulbul Government College',
    location: 'Pabna, Bangladesh',
    year: '2019',
  },
  {
    degree: 'Secondary School Certificate - Science',
    institution: 'Pabna Zilla School',
    location: 'Pabna, Bangladesh',
    year: '2017',
  },
];

export const certifications = [
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: '2024' },
];

/* ------------------------------------------------------------------ *
 * Work
 * ------------------------------------------------------------------ */

export const projects = [
  {
    id: 1,
    title: 'Location-Based Prescription Analysis Tool',
    description:
      'Location-based tool for prescription analysis, featuring easy search, detailed drug insights, and comprehensive medicine data.',
    image: '/images/projects/project0.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/RxLocate-Full',
    previewUrl: 'https://drive.google.com/file/d/1GTYBzkJIc6WB1HYUo-h6J2vGbVTcwQF4/view',
  },
  {
    id: 2,
    title: 'LynxDEV',
    description:
      'All-in-one zero-cost developer platform with interactive courses, code editor, 220+ DSA problems, and 900+ interview questions.',
    image: '/images/projects/project15.jpg',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/LynxDev-Hub_DEV_Community',
    previewUrl: 'https://lynxdev.vercel.app',
  },
  {
    id: 3,
    title: 'Devstacker (NPM CLI)',
    description:
      'Devstacker CLI scaffolds fullstack apps with popular frontend frameworks, Express backend, and MongoDB. Supports JS & TS.',
    image: '/images/projects/project8.png',
    tags: ['NPM Package'],
    codeUrl: 'https://www.npmjs.com/package/devstacker',
    previewUrl: 'https://www.youtube.com/watch?v=Vy8WJS645FA',
  },
  {
    id: 4,
    title: 'Glorify Worship Platform',
    description:
      'Glorify Worship preserves and shares worship songs sung by family members, built with Next.js and Supabase.',
    image: '/images/projects/project11.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Glorify_NextJS_Supabase_PostgreSQL_Tailwind',
    previewUrl: 'https://glorifyworship.vercel.app/',
  },
  {
    id: 5,
    title: 'Atmos Weather App',
    description:
      'Atmos is your go-to solution for accurate and comprehensive weather information with beautiful visualizations.',
    image: '/images/projects/project9.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Atmos_Tanstack_Query_Shadcn_Recharts',
    previewUrl: 'https://weather-atmos.netlify.app/',
  },
  {
    id: 6,
    title: 'LinkUp Video Conference App',
    description:
      'LinkUp is a video conferencing app that allows users to connect, collaborate, and communicate seamlessly through video calls.',
    image: '/images/projects/project10.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Atmos_Tanstack_Query_Shadcn_Recharts',
    previewUrl: 'https://link-up-video.vercel.app/',
  },
  {
    id: 7,
    title: 'Rx-Mart - Pharmacy Management',
    description:
      'Full-stack e-commerce pharmacy platform using Angular, Express.js, and NeonDB (PostgreSQL) with customer/admin interfaces.',
    image: '/images/projects/project14.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Social_App_MERN',
    previewUrl: 'https://rx-mart.vercel.app',
  },
  {
    id: 8,
    title: 'Social App MERN',
    description:
      'MERN-based social app: User-friendly platform for account creation, profile customization, post interaction, and admin controls.',
    image: '/images/projects/project1.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Social_App_MERN',
    previewUrl: 'https://drive.google.com/file/d/1MI0auvwdQjL745ziqD8uaB-y1p_29CvS/view',
  },
  {
    id: 9,
    title: 'JobBidPro',
    description:
      'Effortless login/register, Google login, job addition, updating, bidding, viewing bid requests, accepting/rejecting, and job completion.',
    image: '/images/projects/project3.png',
    tags: ['Web'],
    codeUrl: 'https://github.com/jps27CSE/Job_Bid_Pro_Client',
    previewUrl: 'https://jobbidpro.web.app/',
  },
  {
    id: 10,
    title: 'LuminaShade',
    description:
      'Transform your editor with LuminaShade \u2014 sleek dark themes for developers who prioritize style, readability, and focus.',
    image: '/images/projects/project12.png',
    tags: ['VS Code Extension'],
    codeUrl: 'https://marketplace.visualstudio.com/items?itemName=JackPritomSoren.luminashade',
    previewUrl: 'https://youtu.be/wr0DKzqsttc',
  },
  {
    id: 11,
    title: 'MarkTap',
    description:
      'MarkTap is a fast, lightweight bookmark manager that lets you instantly save, organize, and search your links.',
    image: '/images/projects/project13.png',
    tags: ['Browser Extension'],
    codeUrl:
      'https://microsoftedge.microsoft.com/addons/detail/marktap/ecadpdabhodocncmpgbogmllgilaeonf',
    previewUrl: 'https://youtu.be/tYlfEcNih7c',
  },
];

export const projectFilters = ['All', 'Web', 'NPM Package', 'VS Code Extension', 'Browser Extension'];

/* ------------------------------------------------------------------ *
 * Writing / Watch / Research / Teaching / Memories / Newsletter
 * ------------------------------------------------------------------ */

export const fallbackBlogs = [
  {
    title: 'Understanding Microservices Architecture \u2014 From Monolith to Modern Scalability',
    link: 'https://medium.com/@jackpritomsoren/understanding-microservices-architecture-from-monolith-to-modern-scalability-22e6d45971e8',
    thumbnail: '/images/medium/1.png',
  },
  {
    title: 'Understanding JavaScript Asynchronous Programming: Callbacks, Promises, and Async/Await',
    link: 'https://medium.com/@jackpritomsoren/understanding-javascript-asynchronous-programming-callbacks-promises-and-async-await-f21375935eab',
    thumbnail: '/images/medium/2.png',
  },
  {
    title: 'Understanding the `this` Keyword in JavaScript: A Complete Guide',
    link: 'https://medium.com/@jackpritomsoren/understanding-the-this-keyword-in-javascript-a-complete-guide-9619930c277a',
    thumbnail: '/images/medium/3.png',
  },
];

export const youtube = {
  playlistId: 'PLiGGopVZ-5D3M-sZgSgpAmaJdNKctKnlt',
  get url() {
    return `https://www.youtube.com/playlist?list=${this.playlistId}`;
  },
  fallbackVideos: [
    { id: 'GqX0lhBNHkU', title: 'From Idea to Database Schema \u2014 Real System Design Explained in Bangla' },
    { id: 'aEvHuCyHhv8', title: 'Master Database Relationships in Bangla | Design Scalable Databases Like a Pro' },
    { id: 'Wvc9kQ_BMZA', title: 'The 1% Rule for Programmers \u{1F680} Improve Your Coding Every Day (Bangla)' },
    { id: 'j6DcY1YbYXE', title: 'CORS Explained in Bangla \u{1F510} Why Browsers Block Requests (With Real Example)' },
    { id: 'Sa3Vnc-1ykg', title: 'AI Coding Assistant \u09a0\u09bf\u0995\u09ad\u09be\u09ac\u09c7 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0 \u0995\u09b0\u09ac\u09c7\u0995\u09c7 \u0995\u09c0\u09ad\u09be\u09ac\u09c7? | Prompt Engineering for Developers (Bangla)' },
    { id: 'fbTb7PnzAiU', title: 'Why Array Index Starts from 0? Explained in Bangla' },
    { id: '__51PvJA1Y4', title: 'System Design in Bangla | Choosing the Right Database for Video Streaming Platform' },
    { id: 'EDOK1DWYy4I', title: 'System Design in Bangla | High Level Architecture of Video Streaming Platform' },
    { id: 'xE35ZC9PMjw', title: 'SSL Explained in Bangla \u{1F510} How HTTPS Works Behind the Scenes (Symmetric vs Asymmetric)' },
    { id: '_c_wDV_3ktI', title: 'System Design in Bangla | Video Upload & Streaming API Design (Step-by-Step)' },
  ],
};

export const researchPaper = {
  title: 'Story Book \u2014 A Social Media-based Web Application',
  journal: 'International Journal of Research and Innovation in Social Science',
  doi: '10.51584/IJRIAS.2023.81205',
  url: 'https://doi.org/10.51584/IJRIAS.2023.81205',
  image: '/images/research/1.jpg',
  abstract:
    'This research paper presents a MERN-based social media platform, enabling users to share text and images, connect via friend requests, engage with posts through likes and comments, and manage content efficiently.',
  points: [
    'Full-stack MERN implementation (MongoDB, Express, React, Node.js)',
    'Feature-rich social platform with posts, reactions, and comments',
    'User-friendly interface with registration/login and profile management',
    'Admin panel for content moderation and issue resolution',
  ],
};

export const courses = [
  {
    id: 1,
    title: 'System Design Mastery Course in Bangla',
    description:
      'Learn to design scalable and efficient systems. Master fundamental concepts of system architecture and solve real-world design problems.',
    thumbnail: '/images/courses/systemdesign.jpg',
    level: 'All Levels',
    price: 'Free',
    category: 'System Design',
    link: 'https://www.youtube.com/playlist?list=PLiGGopVZ-5D0lSZmDPBSlg9bT4kncg9aX',
  },
  {
    id: 2,
    title: 'JavaScript Deep Concepts Mastery Course (Bangla)',
    description:
      'Understand how JavaScript works behind the scenes. Master internals and think like an engineer with practical examples.',
    thumbnail: '/images/courses/javascript.jpg',
    level: 'Advanced',
    price: 'Free',
    category: 'JavaScript',
    link: 'https://www.youtube.com/playlist?list=PLiGGopVZ-5D0TGaLomf01a7NdUo6hQMzf',
  },
  {
    id: 3,
    title: 'Web Security Essentials in Bangla',
    description:
      'Learn web authentication, cookies, sessions, JWTs, and essential security concepts explained in Bangla.',
    thumbnail: '/images/courses/websecurity.jpg',
    level: 'Intermediate',
    price: 'Free',
    category: 'Security',
    link: 'https://www.youtube.com/playlist?list=PLiGGopVZ-5D2SawszQ8kzJAUBCVnCNtjn',
  },
  {
    id: 4,
    title: 'AI Engineering for Software Engineers (Bangla)',
    description: 'Build modern AI-powered applications with LLMs, RAG systems, and AI agents.',
    thumbnail: '/images/courses/ai.png',
    level: 'Beginner to Advanced',
    price: 'Free',
    category: 'AI Engineering',
    link: 'https://www.youtube.com/playlist?list=PLiGGopVZ-5D1V3EDv2ciYLq5cw2AkU-XP',
  },
  {
    id: 5,
    title: 'Docker for Developers: Complete Beginner to Pro (Bangla)',
    description:
      'Learn Docker from zero to pro with hands-on lessons on containers, images, Docker CLI, and real development workflows.',
    thumbnail: '/images/courses/docker.png',
    level: 'Beginner to Intermediate',
    price: 'Free',
    category: 'DevOps',
    link: 'https://www.youtube.com/playlist?list=PLiGGopVZ-5D3NSyVK8xrHLQwfPe6oSL3Q',
  },
];

export const memories = [
  { src: '/images/photo_album/1.jpg', alt: 'Honored to receive my Project Completion Certificate from the Manager of SQUARE Health Ltd.' },
  { src: '/images/photo_album/2.jpg', alt: 'Celebrating the Pohela Boishakh Festival with the Engineering and Business Teams of SQUARE Health Ltd.' },
  { src: '/images/photo_album/3.jpg', alt: 'A Moment of Joy \u2014 Project Completion Celebration at SQUARE Health Ltd.' },
  { src: '/images/photo_album/4.jpg', alt: 'The team behind the Jotno App at SQUARE Health Ltd.' },
  { src: '/images/photo_album/5.jpg', alt: 'The Software Engineering Team, along with Honorable Seniors and Colleagues.' },
  { src: '/images/photo_album/6.jpg', alt: 'Team lunch celebration at SQUARE Health Ltd.' },
];

export const newsletter = {
  title: 'Inside the Stack with Jack',
  description:
    'Full-stack engineering, system design, and AI \u2014 real-world patterns, scalable architectures, and practical programming.',
  image: '/images/newsletter.jpg',
  url: 'https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7429800998791196672',
  subscribers: 1500,
  includes: [
    'Deep dives into full-stack architecture',
    'System design patterns and best practices',
    'Software engineering career tips',
    'RAG, AI topics, and practical programming',
  ],
};

export const contact = {
  formEndpoint: 'https://formspree.io/f/xnqkewaz',
  heading: "Let's talk",
  subheading:
    'Got a product to build, a role to fill, or an architecture to untangle? Send a note and I will get back to you.',
};

/* ------------------------------------------------------------------ *
 * Marquee bands — editorial filler between sections
 * ------------------------------------------------------------------ */

export const marqueeBands = [
  'Selected Work',
  'Built With Care',
  'Open Source',
  'Shipped',
];

/* ------------------------------------------------------------------ *
 * Stats — derived from the real content above, never hand-written.
 * Declared last so it can read the collections above.
 * ------------------------------------------------------------------ */

export const statLine = {
  projects: projects.length,
  skillAreas: skillCategories.length,
  courses: courses.length,
  stackIcons: techStack.length,
  papers: 1,
  subscribers: newsletter.subscribers,
};

/* ------------------------------------------------------------------ *
 * Command palette index — every reachable thing on the site, derived
 * from the collections above. Nothing here is written by hand.
 * ------------------------------------------------------------------ */

export const commands = [
  ...sections
    .filter((s) => s.nav)
    .map((s, i) => ({
      id: `nav-${s.id}`,
      group: 'Jump to',
      label: s.nav,
      hint: `§ ${String(i + 1).padStart(2, '0')}`,
      href: `#${s.id}`,
    })),

  ...projects.map((p) => ({
    id: `work-${p.id}`,
    group: 'Work',
    label: p.title,
    hint: p.tags.join(' · '),
    href: p.previewUrl,
    search: p.description,
  })),

  ...courses.map((c) => ({
    id: `course-${c.id}`,
    group: 'Courses',
    label: c.title,
    hint: c.category,
    href: c.link,
    search: c.description,
  })),

  {
    id: 'paper',
    group: 'Research',
    label: researchPaper.title,
    hint: `DOI ${researchPaper.doi}`,
    href: researchPaper.url,
    search: researchPaper.abstract,
  },

  ...socials.map((s) => ({
    id: `social-${s.label}`,
    group: 'Elsewhere',
    label: s.label,
    hint: 'Profile',
    href: s.href,
  })),

  {
    id: 'resume',
    group: 'Elsewhere',
    label: 'Download résumé',
    hint: 'PDF',
    href: identity.resumeUrl,
  },
];
