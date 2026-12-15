// All site copy lives here, taken from the CV.
// Edit this file to update the site's text.

export const profile = {
  name: "Nicolás Guzzetti",
  firstName: "Nicolás",
  lastName: "Guzzetti",
  role: "Product Engineer",
  location: "Barcelona, Spain",
  availability: "Open to remote",
  email: "nicguzzetti@yahoo.com",
  linkedin: "https://www.linkedin.com/in/nicolas-guzzetti-712797207/",
  photo: "/nic.webp",
  tagline:
    "I turn large, complex datasets into clear, usable tools — and I'm my team's UX/UI expert.",
  summary:
    "Product engineer with 5 years of experience turning large, complex datasets into clear, usable tools, from livestreaming analytics to hotel revenue management. I'm the team's UX/UI expert and the go-to person when colleagues need help. I take features from idea to release: proposing them, shaping the UX with designers and building them with backend engineers.",
};

export const stats = [
  { value: "5", label: "Years of experience" },
  { value: "2", label: "Data products shipped on" },
  { value: "4", label: "Languages spoken" },
];

export const contactHeadline = ["Let's turn", "your data into", "something clear."];

export type Role = {
  title: string;
  period: string;
};

export type Job = {
  company: string;
  url?: string;
  description: string;
  roles: Role[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Hatchet",
    url: "https://hatchet.gg",
    description: "Analytics platform for gaming, social media and live streaming",
    roles: [
      { title: "Product Engineer", period: "Nov 2026 — Present" },
      { title: "Frontend Developer", period: "2023 — Nov 2026" },
    ],
    highlights: [
      "UX/UI expert of the team and go-to reference for colleagues: shaped the full application redesign with the design team (UX input, flow changes, technical trade-offs and frontend rollout planning), built reusable components to improve consistency across the app, and implemented dark mode across the entire app.",
      "Proposed a workflow that led to a partnership agreement with YouTube around YouTube BrandConnect, giving Hatchet access to custom metrics from YouTube.",
      "Proposed and scoped an AI-assisted search feature with the product team, designed its filtering and tagging UX, and iterated on it based on user feedback.",
      "Built dashboards and data visualizations with Highcharts that turn large social media and live-streaming datasets into readable charts, using Blaze in the Meteor framework.",
      "Worked with backend engineers on data delivery from MongoDB to the frontend, keeping loading times low as streaming data volumes grew.",
      "Used Claude Code daily to prototype features quickly, debug and review code, and refactor existing code, working in Scrum sprints with Jira, Confluence and Git.",
    ],
  },
  {
    company: "Willow System",
    description: "Revenue management software for hotel groups",
    roles: [{ title: "Frontend Developer", period: "2021 — 2023" }],
    highlights: [
      "Built the frontend for a hotel revenue management system with group-booking pricing.",
      "Developed a custom API integration with hotel Property Management Systems (PMS).",
      "Built a responsive React admin dashboard on a Symfony (PHP) REST API.",
    ],
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Blaze (Meteor)",
  "MongoDB",
  "MySQL",
  "Highcharts",
  "Git",
  "Jira",
  "Confluence",
  "Claude Code",
];

export const education = [
  {
    title: "Front-End Bootcamp",
    detail: "HTML, CSS, JavaScript, Vue.js",
    school: "Ironhack, Barcelona",
    year: "2022",
  },
  {
    title: "Python Bootcamp",
    school: "CICE, Madrid",
    year: "2021",
  },
];

export const languages = [
  { name: "Spanish", level: "C2" },
  { name: "Catalan", level: "C2" },
  { name: "Portuguese", level: "C2" },
  { name: "English", level: "C2" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
