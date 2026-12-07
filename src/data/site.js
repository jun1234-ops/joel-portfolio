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

// Newest first. Evidence: src null shows a placeholder; link is optional.
// Real files go in public/evidence/ and src becomes "/evidence/file.jpg".
export const journey = [
    {
    id: 1,
    category: "Certification",
    title: "McKinsey.org Forward Program",
    place: "McKinsey.org ",
    period: "Dec 2026",
    summary: "This program enables participants to develop practical skills for success in the future of work. Participants learn how to apply the McKinsey approach to problem-solving, become more effective and influential communicators and develop adaptable and resilience mindsets and habits. They also learn how to plan for and develop a foundational digital toolkit..",
    details: ["Practical skills for success in the future of work", "Problem-solving", "Effective communication", "Adaptable and resilient mindsets", "Foundational digital toolkit"],
    evidence: [{ label: "Certificate", src: "/evidence/McKinsey.org.jpg", link: "https://www.credly.com/earner/earned/share/d6e7d915-89a5-4382-ad22-3b34c0737fd7" }],
  },
  {
    id: 2,
    category: "Certification",
    title: "Project Management 101",
    place: "Simplilearn",
    period: "Nov 2026",
    summary: "Foundations of project management and product management.",
    details: ["Project Management and Product Management skills"],
    evidence: [{ label: "Certificate", src: "/evidence/Project.jpg", link: "https://simpli-web.app.link/e/diCvwph9F8b" }],
  },
  {
    id: 3,
    category: "Certification",
    title: "Video Editing & VFX with CapCut",
    place: "AQ Skills",
    period: "Oct 2026",
    summary: "Video production and editing for digital content.",
    details: ["Video Production", "Video Editing"],
    evidence: [{ label: "Certificate", src: "/evidence/video.png", link: "https://www.aqskill.org/verify/301459A80232" }],
  },
  {
    id: 4,
    category: "Experience",
    title: "Project Manager / IT Personnel",
    place: "SandwichAI Company Limited · Lagos",
    period: "Jan 2026 – Oct 2026",
    summary:
      "Coordinated an AI-powered restaurant operations platform built to automate and streamline restaurant workflows.",
    details: [
      "Oversaw collaboration between technical and business teams across planning, development, testing and deployment",
      "Ran client onboarding and product demonstrations to drive platform adoption",
      "Provided IT and product support by identifying issues and coordinating fast resolutions",
    ],
    evidence: [{ label: "Reference letter", src: null, link: null }],
  },
  {
    id: 5,
    category: "Experience",
    title: "Project Manager / IT Personnel",
    place: "FoodiBanc Company Limited · Lagos",
    period: "Jan 2026 – Oct 2026",
    summary:
      "Coordinated the development and delivery of FoodiBanc's web and mobile products.",
    details: [
      "Turned business requirements into features, workflows, priorities and delivery timelines",
      "Tracked development progress, managed dependencies and cleared bottlenecks",
      "Oversaw testing, QA feedback, bug tracking and feature validation",
      "Supported client onboarding through demos, troubleshooting and technical guidance",
    ],
    evidence: [{ label: "Reference letter", src: null, link: null }],
  },
  {
    id: 6,
    category: "Certification",
    title: "Social Media Marketing Certification II",
    place: "HubSpot Academy",
    period: "Jan 2026 - Feb 2028",
    summary: "Advanced social media marketing.",
    details: ["Issued by HubSpot Academy"],
    evidence: [{ label: "Certificate", src:"/evidence/social.png", link:"https://app-eu1.hubspot.com/academy/achievements/jv8pqcp4/en/1/joel-tochi/social-media-marketing-certification-ii" }],
  },
    {
    id: 7,
    category: "Experience",
    title: "Virtual Assistant",
    place: "Team Xcel · Owerri",
    period: "Mar 2023 – Dec 2025",
    summary:
      "Remote virtual assistant work that grew into design, social media and data organisation skills.",
    details: [
      "Started and ran my own official Instagram and LinkedIn accounts, building my personal brand from scratch",
      "Learned design with Canva and used it for real content",
      "Helped small businesses organise their data",
      "Managed social media accounts",
      "Built the everyday soft skills of remote client work",
    ],
    evidence: [{ label: "Screenshot of work", src: null, link: null }],
  },
  {
    id: 8,
    category: "Certification",
    title: "Social Media Marketing",
    place: "HubSpot Academy",
    period: "Dec 2025",
    summary: "Foundations of social media marketing.",
    details: ["Issued by HubSpot Academy"],
    evidence: [{ label: "Certificate", src: "/evidence/social1.png", link: "https://app-eu1.hubspot.com/academy/achievements/y0v90gy7/en/1/joel-tochi/social-media-marketing" }],
  },
  {
    id: 9,
    category: "Certification",
    title: "Notion Workflows Badge",
    place: "Notion",
    period: "Dec 2025",
    summary: "Building workflows and automations in Notion.",
    details: ["Issued by Notion"],
    evidence: [{ label: "Certificate", src: "/evidence/Notion.jpg", link: "https://verify.skilljar.com/c/c5fa9xta7qvi" }],
  },
  {
    id: 10,
    category: "Certification",
    title: "Notion Essentials Badge",
    place: "Notion",
    period: "Dec 2025 · Expires Dec 2027",
    summary: "Core skills for organising work in Notion.",
    details: ["Issued by Notion"],
    evidence: [{ label: "Certificate", src: "/evidence/Notion1.jpg", link: "https://verify.skilljar.com/c/ch738f7ino7u" }],
  },
  {
    id: 11,
    category: "Certification",
    title: "Make Foundation",
    place: "Make",
    period: "Dec 2025",
    summary: "Foundations of no-code workflow automation.",
    details: ["Issued by Make"],
    evidence: [{ label: "Certificate", src: "/evidence/make.png", link: "https://www.credly.com/badges/.../linked_in_profile" }],
  },
  {
    id: 12,
    category: "Education",
    title: "B.Sc. Computer Science",
    place: "Federal University of Technology, Owerri (FUTO)",
    period: "Oct 2020 – Aug 2025",
    summary:
      "Graduated with a CGPA of 4.42 / 5.0, Second Class Upper.",
    details: [
      "Built software with Python, Django and MySQL",
      "Led project teams during my time at FUTO",
    ],
    evidence: [
      { label: "Degree certificate", src: null, link: null },
      { label: "Graduation photo", src: null, link: null },
    ],
  },
  {
    id: 13,
    category: "Certification",
    title: "CyberOps Associate",
    place: "Cisco",
    period: "Dec 2024 · Expires Dec 2030",
    summary: "Security operations fundamentals: monitoring, detecting and responding to threats.",
    details: ["Issued by Cisco"],
    evidence: [{ label: "Certificate", src: "/evidence/cisco.png", link: "https://www.credly.com/badges/945a7761-3fbf-4ce4-aaab-e23e84dcd855/linked_in_profile" }],
  },
    {
    id: 14,
    category: "Training",
    title: "Cybersecurity Awareness Educator",
    place: "Community school and public outreach · Owerri, Imo State",
    period: "Add year",
    summary:
      "Taught 100+ students and community members how to spot phishing and protect their accounts.",
    details: [
      "Started with classes at a community school in Owerri",
      "Took the message to the streets and markets, reaching both young and old",
      "Kept the lessons practical: recognising phishing and securing accounts",
    ],
    evidence: [{ label: "Photo from a session", src: null, link: null }],
  },
    {
    id: 15,
    category: "Training",
    title: "SIWES / Industrial Training",
    place: "Add organisation",
    period: "200 level · add year",
    summary:
      "Industrial training placement during my 200 level, in a data science-related area.",
    details: [
      "Add the tasks you handled once you check your logbook",
    ],
    evidence: [
      { label: "Logbook page", src: null, link: null },
      { label: "Acceptance letter", src: null, link: null },
    ],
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

export const achievements = [
  {
    id: 1,
    category: "Academic",
    title: "Graduated with Second Class Upper Honours",
    date: "Aug 2025",
    description:
      "Completed a B.Sc. in Computer Science at the Federal University of Technology, Owerri, with a CGPA of 4.42 / 5.0.",
    evidence: [
      { label: "Degree certificate", src: null },
      { label: "Graduation photo", src: null },
    ],
  },
  {
    id: 2,
    category: "Academic",
    title: "Led project teams at FUTO",
    date: "2020 – 2025",
    description:
      "Took on leadership of university project teams, which is where my coordination skills began.",
    evidence: [{ label: "Project photo", src: null }],
  },
  {
    id: 3,
    category: "Professional",
    title: "Coordinated two products at once",
    date: "Jan – Oct 2026",
    description:
      "Managed delivery, testing and client onboarding for FoodiBanc and Sandwich AI together in a fast-paced startup.",
    evidence: [{ label: "Work screenshot", src: null }],
  },
  {
    id: 4,
    category: "Professional",
    title: "Earned 8 certifications in two years",
    date: "Dec 2024 – Nov 2026",
    description:
      "Built skills across cybersecurity, project management, workflow automation, video and marketing, each with a verifiable credential.",
    evidence: [{ label: "See my Journey section", src: null }],
  },
  {
    id: 5,
    category: "Personal",
    title: "Taught 100+ people to spot phishing",
    date: "Owerri, Imo State",
    description:
      "Ran cybersecurity awareness classes at a community school, then in streets and markets for old and young.",
    evidence: [{ label: "Photo from outreach", src: null }],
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