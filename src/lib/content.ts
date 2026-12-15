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
  github: "https://github.com/nicguzz",
  cv: "https://mega.nz/file/EZtwUSSD#9zySwyrm6EOxqh9MZDdAIVKI22hOwnVo4EBQd1tf96s",
  photo: "/nic.webp",
  tagline:
    "I care about what gets built, not just how. I take products from user problem to shipped feature — and I'm my team's UX/UI expert.",
  summary:
    "I'm a product engineer: I start from the user's problem, not the ticket. For 5 years I've turned large, complex datasets into clear, usable tools, from livestreaming analytics to hotel revenue management. I propose features, design the UX and UI myself, build them with backend engineers and iterate on user feedback. I'm also the team's UX/UI expert and the go-to person when colleagues need help.",
};

export const stats = [
  { value: "5 yrs", label: "Building data-heavy products" },
  { value: "Idea → Release", label: "Features owned end to end" },
  { value: "UX/UI", label: "The team's go-to reference" },
];

/** "How I work": each pillar is backed by a real example from the CV. */
export const approach = [
  {
    title: "Start from the user",
    body: "I look at what users ask for and where they get stuck before writing code.",
    proof: "Pushed for dark mode at Hatchet because users kept requesting it.",
  },
  {
    title: "Design it myself",
    body: "I propose features, scope them with product, then design the flows and UI myself.",
    proof: "Proposed and scoped Hatchet's AI-assisted search and designed its filtering and tagging UX.",
  },
  {
    title: "Build it end to end",
    body: "I weigh technical trade-offs, plan the rollout and ship with backend engineers.",
    proof: "Planned the frontend rollout of Hatchet's full application redesign.",
  },
  {
    title: "Iterate & raise the bar",
    body: "I ship, listen to feedback and improve, and I build components that keep the product consistent.",
    proof: "Iterated on AI search from user feedback; built reusable components across the app.",
  },
];

export const contactHeadline = ["Let's build", "products people", "actually use."];

export type Role = {
  title: string;
  period: string;
};

export type Job = {
  company: string;
  url?: string;
  /** Company logo shown instead of the name (see Experience.tsx). */
  logo?: "hatchet";
  description: string;
  roles: Role[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Hatchet",
    url: "https://hatchet.gg",
    logo: "hatchet",
    description: "Analytics platform for gaming, social media and live streaming",
    roles: [
      { title: "Product Engineer", period: "Nov 2026 — Present" },
      { title: "Frontend Developer", period: "2023 — Nov 2026" },
    ],
    highlights: [
      "Proposed and scoped an AI-assisted search feature with the product team, designed its filtering and tagging UX, and iterated on it based on user feedback.",
      "UX/UI expert of the team and go-to reference for colleagues: designed the full application redesign end to end (UX, flow changes, technical trade-offs and frontend rollout planning), built reusable components to improve consistency across the app, and pushed for dark mode in response to user requests, defining its color system and rolling it out across the entire app.",
      "Proposed a workflow that led to a partnership agreement with YouTube around YouTube BrandConnect, giving Hatchet access to custom metrics from YouTube.",
      "Turned large social media and live-streaming datasets into readable dashboards and data visualizations, built with Highcharts and Blaze in the Meteor framework.",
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

export type Project = {
  name: string;
  tagline: string;
  status: string;
  problem: string;
  daily: string;
  decisions: string[];
  stack: string[];
  /** Only set when the repo or app is public. */
  url?: string;
};

export const projects: Project[] = [
  {
    name: "BillNest",
    tagline: "A household bill manager for multiple homes.",
    status: "Personal project · in daily use",
    problem:
      "Household bills for more than one home end up scattered across emails, PDFs and supplier portals. It's hard to see what's still unpaid, what's overdue and how much each home really costs per month.",
    daily:
      "I use it every day to keep my household bills in one place: I log each bill when it arrives and check the dashboard to see what's due, what's overdue and where the money goes by month and category.",
    decisions: [
      "Money stored as integer minor units, never floating point, and currencies are never mixed in totals.",
      "AI document extraction is planned as a draft that needs my approval: AI output never writes to financial records directly.",
      "Invite-only sign-in and server-side authorization on every home.",
      "Shipped in small milestones with CI for linting, types, tests, migrations and builds.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Supabase Auth", "Tailwind", "shadcn/ui", "Recharts", "Zod", "Vitest", "Bun"],
  },
];

/** Product skills, each backed by the experience above (no icons). */
export const productSkills = [
  "Feature scoping",
  "UX/UI design",
  "User feedback & iteration",
  "Design systems & components",
  "Data visualization",
  "Cross-functional collaboration",
  "Technical trade-offs",
  "Rollout planning",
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
  { href: "#approach", label: "Approach" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
