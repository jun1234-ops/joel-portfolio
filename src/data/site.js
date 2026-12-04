// All placeholder content lives here. Replace it whenever you're ready.

export const profile = {
  name: "Joel Tochi",
  greeting: "Hello There!",
  headline:
    "Tech Operations & Project Coordination · QA · IT Support · Client Onboarding",
  // The roles that type out in the hero
    roles: ["Project Coordinator", "IT Support Specialist"],

  intro:
    "A Computer Science graduate who makes technology work for people. I turn business requirements into shipped features, catch problems before users do, and follow up until nothing falls through the cracks.",
  photo: "/images/joel.jpg",
  primaryButton: { label: "View My Journey", href: "#journey" },
  secondaryButton: { label: "Download CV", href: "#" },
  floatingTags: ["Computer Science Graduate", "Open to opportunities"],
  skills: [
    "Project Coordination",
    "QA & Testing",
    "Client Onboarding",
    "IT Support",
    "Product Support",
    "Cybersecurity Awareness",
  ],
};
// The full map of the portfolio. We'll build each one properly later.
export const sections = [
  {
    id: "about",
    label: "About Me",
    title: "Who is Joel Tochi?",
    note: "Your story, background and personal side.",
  },
  {
    id: "journey",
    label: "My Journey",
    title: "Education, Experience & Certifications",
    note: "A timeline of school, work, training and certificates.",
  },
  {
    id: "achievements",
    label: "Achievements",
    title: "Milestones & Evidence",
    note: "Wins, growth moments, with proof attached.",
  },
  {
    id: "projects",
    label: "Projects",
    title: "Things I've Built",
    note: "Project cards with screenshots and links.",
  },
  {
    id: "blog",
    label: "Reflections",
    title: "Notes & Lessons",
    note: "Writing about what you're learning.",
  },
  {
    id: "contact",
    label: "Contact",
    title: "Let's Connect",
    note: "A contact form and your links.",
  },
];

export const journeyCategories = [
  "All",
  "Education",
  "Experience",
  "Certification",
  "Training",
];

// Each entry is one moment on your timeline. Add, remove or edit freely.
export const journey = [
  {
    id: 1,
    category: "Education",
    title: "B.Sc. Computer Science",
    place: "Your University Name",
    period: "20XX – 20XX",
    summary: "A short line about your degree. Placeholder text.",
    details: [
      "Key area of study or final project goes here",
      "A lesson or skill you carried out of school",
    ],
    evidence: ["Certificate or transcript", "Graduation photo"],
  },
  {
    id: 2,
    category: "Training",
    title: "SIWES / Industrial Training",
    place: "Organisation Name",
    period: "20XX",
    summary: "What you did and learned during your industrial training.",
    details: [
      "A responsibility you handled",
      "Something you learned or improved",
    ],
    evidence: ["Training letter", "Logbook page"],
  },
  {
    id: 3,
    category: "Certification",
    title: "Cybersecurity Course",
    place: "Platform or Provider",
    period: "20XX",
    summary: "What the course covered and why you took it.",
    details: ["Topics covered", "What you can now do because of it"],
    evidence: ["Certificate", "Course progress screenshot"],
  },
  {
    id: 4,
    category: "Experience",
    title: "IT Support",
    place: "Company Name",
    period: "20XX – Present",
    summary: "Your role, in one or two sentences.",
    details: [
      "A problem you solved",
      "A measurable result, if you have one",
    ],
    evidence: ["Reference letter", "Work photo"],
  },
  {
    id: 5,
    category: "Experience",
    title: "Project Management",
    place: "Company Name",
    period: "20XX – 20XX",
    summary: "The projects you managed and your part in them.",
    details: ["A project you delivered", "Tools or methods you used"],
    evidence: ["Project report", "Team photo"],
  },
];

export const about = {
  label: "About Me",
  title: "Who is",
  hook: "Features slipping? Bugs showing up after launch? Nobody has the full picture? If you nodded at even one, I can help.",
  bio: [
    "I'm a Computer Science graduate who makes technology work for people. I started out building software with Python, Django and MySQL, then moved to the side where products meet real users: coordinating teams, testing, and onboarding clients.",
    "I listen first, keep things clear, and follow up until everyone knows what happens next. I understand code well enough to talk to developers, and I explain things plainly enough that everyone else can follow.",
    "Away from the desk, I teach people how to spot phishing and protect their accounts. I've trained 100+ students and community members so far. I graduated from FUTO with a CGPA of 4.42 / 5.0 (Second Class Upper).",
  ],
  quote:
    "My job is to make sure nothing falls through the cracks and everyone knows what happens next.",
  stats: [
    { value: 100, suffix: "+", label: "People trained on cybersecurity" },
    { value: 8, suffix: "", label: "Certifications" },
    { value: 3, suffix: "+", label: "Years of experience" },
  ],
  beyondWork: [
    "Community cybersecurity educator",
    "Video & content creation",
    "Notion & workflow automation",
    "Always learning",
  ],
  cv: { label: "Download CV", href: "#" },
  signature: "Joel Tochi",
};

export const achievementCategories = [
  "All",
  "Academic",
  "Professional",
  "Personal",
];

// src: null shows a placeholder. When you have a real file, put it in
// public/evidence/ and set src: "/evidence/your-file.jpg"
export const achievements = [
  {
    id: 1,
    category: "Academic",
    title: "Achievement Title One",
    date: "Month 20XX",
    description:
      "What you achieved and why it mattered. Placeholder text for now.",
    evidence: [
      { label: "Certificate", src: null },
      { label: "Photo", src: null },
    ],
  },
  {
    id: 2,
    category: "Professional",
    title: "Achievement Title Two",
    date: "Month 20XX",
    description: "A win at work, a problem you solved, or a result you delivered.",
    evidence: [{ label: "Screenshot", src: null }],
  },
  {
    id: 3,
    category: "Personal",
    title: "Achievement Title Three",
    date: "Month 20XX",
    description: "A personal milestone or a moment of growth you're proud of.",
    evidence: [
      { label: "Photo", src: null },
      { label: "Letter", src: null },
      { label: "Document", src: null },
    ],
  },
];

// image: null shows a placeholder. Later, put a screenshot in public/projects/
// and set image: "/projects/your-screenshot.jpg"
// A link with href: null is hidden, so only add links you actually have.
export const projects = [
  {
    id: 1,
    title: "Project Title One",
    type: "Web App",
    description:
      "What the project does, the problem it solves and your part in it. Placeholder text.",
    tags: ["Tag", "Tag", "Tag"],
    image: null,
    links: [
      { label: "Live Demo", href: null },
      { label: "Source Code", href: null },
    ],
  },
  {
    id: 2,
    title: "Project Title Two",
    type: "IT Support",
    description:
      "A support or infrastructure project: what was broken, what you did, what improved.",
    tags: ["Tag", "Tag"],
    image: null,
    links: [{ label: "Case Study", href: null }],
  },
  {
    id: 3,
    title: "Project Title Three",
    type: "Project Management",
    description:
      "A project you managed: scope, team, timeline and the outcome you delivered.",
    tags: ["Tag", "Tag", "Tag"],
    image: null,
    links: [{ label: "Project Report", href: null }],
  },
];

export const reflections = [
  {
    id: 1,
    tag: "Lesson",
    title: "Reflection Title One",
    date: "Month 20XX",
    readTime: "3 min read",
    excerpt: "A one or two line teaser of what this note is about.",
    body: [
      "First paragraph of the note. Placeholder text for now.",
      "Second paragraph: what you learned and how it changed the way you work.",
    ],
  },
  {
    id: 2,
    tag: "Career",
    title: "Reflection Title Two",
    date: "Month 20XX",
    readTime: "4 min read",
    excerpt: "Something from your IT support or project management journey.",
    body: [
      "First paragraph of the note. Placeholder text for now.",
      "Second paragraph with the takeaway.",
    ],
  },
  {
    id: 3,
    tag: "Learning",
    title: "Reflection Title Three",
    date: "Month 20XX",
    readTime: "2 min read",
    excerpt: "Something you are studying, such as cybersecurity.",
    body: ["Placeholder text for now.", "What you want to explore next."],
  },
];

// A link with href: null is hidden. Add only the ones you have.
export const contact = {
  intro:
    "Have an opportunity, a question, or just want to say hello? Send a message and I'll get back to you.",
  email: "joeltochi.dev@gmail.com",
  socials: [
    { icon: "linkedin", label: "LinkedIn", handle: "@your-handle", href: null },
    { icon: "github", label: "GitHub", handle: "@your-handle", href: null },
    { icon: "x", label: "X (Twitter)", handle: "@your-handle", href: null },
    { icon: "instagram", label: "Instagram", handle: "@your-handle", href: null },
    { icon: "whatsapp", label: "WhatsApp", handle: "+234 000 000 0000", href: null },
  ],
};

export const services = {
  label: "Services",
  title: "What I",
  highlight: "Do",
  items: [
    {
      icon: "project",
      title: "Project Coordination",
      text: "I turn business requirements into clear features, timelines and priorities, then follow up until things ship.",
    },
    {
      icon: "qa",
      title: "Testing & QA",
      text: "Bug tracking, feature checks and honest feedback before users find the problems.",
    },
    {
      icon: "support",
      title: "IT Support & Client Onboarding",
      text: "Demos and walkthroughs that help people actually use what was built, and fast fixes when something breaks.",
    },
    {
      icon: "security",
      title: "Cybersecurity Awareness",
      text: "I've taught 100+ students and community members how to spot phishing and protect their accounts.",
    },
  ],
};

// "icon" is the exact name from react-icons/si. If a logo doesn't exist,
// the strip shows a lettered badge instead, so nothing ever breaks.
export const tools = [
  { icon: "SiNotion", label: "Notion" },
  { icon: "SiCanva", label: "Canva" },
  { icon: "SiPython", label: "Python" },
  { icon: "SiDjango", label: "Django" },
  { icon: "SiMysql", label: "MySQL" },
  { icon: "SiGit", label: "Git" },
  { icon: "SiGithub", label: "GitHub" },
  { icon: "SiCisco", label: "Cisco" },
  { icon: "SiJira", label: "Jira" },
  { icon: "SiTrello", label: "Trello" },
  { icon: "SiSlack", label: "Slack" },
  { icon: "SiFigma", label: "Figma" },
  { icon: "SiClickup", label: "ClickUp" },
  { icon: "SiGoogle", label: "Google Workspace" },
];