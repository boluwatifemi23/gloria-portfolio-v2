// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Gloria Aguedu",
  fullName: "Aguedu Uchechukwu Gloria",
  tagline: "Full-stack developer · CRM & revenue operations · Lagos",
  ring: "GLORIA AGUEDU · FULL-STACK · CRM · REVOPS · AUTOMATION · ",
  intro:
    "I build software and business systems that people actually use: web apps on the MERN stack, CRMs that run sales and customer teams, and the revenue operations that turn enquiries into sales.",
  sub: "I understand the business side too. I map the process, build the system, train the team and measure the result. Developer since January 2025.",
  email: "uchechuwkugloria44@gmail.com",
  phone: "+234 802 358 5979",
  phoneHref: "tel:+2348023585979",
  linkedin: "https://www.linkedin.com/in/uchechuwku-aguedu-gloria-0b62433b4",
  github: "https://github.com/boluwatifemi23",
  cv: "/Gloria_Aguedu_CV.pdf",
};

export const marquee = [
  "MongoDB", "Express", "React", "Node.js", "Next.js", "TypeScript", "Tailwind",
  "Revenue Ops", "Freshsales", "HubSpot", "Salesforce", "SQL", "Python",
];

export const stats = [
  { value: "32", label: "automated email and WhatsApp sequences built for one sales team" },
  { value: "36", label: "staff onboarded onto a new HR system, end to end" },
  { value: "95→5", label: "deal fields cut to the five that matter, so reports became reliable" },
  { value: "30 min", label: "response rule, with automatic reassignment so no lead waits" },
];

export const services = [
  {
    title: "Full-stack development",
    text: "Web apps, dashboards and APIs with MongoDB, Express, React, Node.js and Next.js, from data model to deployment.",
  },
  {
    title: "Revenue operations",
    text: "Lead routing, round robin, response-time rules, MQL/SQL scoring, pipelines and sales reporting that move every lead towards revenue.",
  },
  {
    title: "CRM implementation",
    text: "Pipelines, fields, roles and permissions set up cleanly, data cleaned and migrated, teams trained until it sticks.",
  },
  {
    title: "Automation & integrations",
    text: "Webhooks and Node.js services that connect the CRM to email, WhatsApp, calls, scoring and dashboards.",
  },
];

export type Project = {
  slug: string;
  label: string;
  title: string;
  summary: string;
  chips: string[];
  theme: "purple" | "deep" | "black" | "white" | "lavender" | "night";
  problem: string;
  built: string[];
  results: string[];
  stack: string[];
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "sql-conversion-machine",
    label: "Full-stack · Revenue ops",
    title: "SQL Conversion Machine",
    summary:
      "A Node.js and MongoDB platform that takes a real estate enquiry from first form to booked inspection, with round robin, reminders, sequences and a live dashboard.",
    chips: ["Node.js · Express · MongoDB", "Freshsales API · SendGrid", "Live in production"],
    theme: "purple",
    problem:
      "Enquiries from many landing pages and channels landed in the CRM, but follow-up depended on each salesperson remembering. Leads went cold, owners clashed and management could not see what was happening.",
    built: [
      "SDR round robin that never overrides a salesperson already working a lead.",
      "24-hour auto-reassignment for leads nobody has touched, and a sales-closer fallback after two moves.",
      "16 email and 16 WhatsApp nurture sequences, call and inspection reminders, and a confirm and reschedule site.",
      "Reply tracking with SendGrid Inbound Parse, and call data pulled from the Freshcaller API.",
      "Two-way Freshsales sync: webhooks bring every new lead in, and the API writes owner, score, grade, funnel stage, deal, inspection status and every message back to the CRM record.",
      "MQL → SAL → SQL workflow with a 30-minute accept-or-reject task, plus mixed email, SMS and WhatsApp sequences that stop on any reply.",
      "Per-user permissions, bulk sends and a live management dashboard embedded inside Freshsales.",
    ],
    results: [
      "Live in production since October 2026 as the team's only lead-conversion system.",
      "Every lead gets timely, consistent follow-up, with a 30-minute response rule.",
      "Calls made outside the CRM are now counted in reports.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Freshsales API", "Freshcaller API", "SendGrid", "Hostinger"],
    demo: "/case-studies/sql-conversion-machine.html",
  },
  {
    slug: "lifecycle-email-journeys",
    label: "Lifecycle · Email & WhatsApp",
    title: "Lifecycle Email Journeys",
    summary:
      "Email, WhatsApp and SMS journeys for several brands, from first enquiry to booking, decision and win-back, with every email tracked so the weak ones get rewritten.",
    chips: ["SendGrid · Inbound Parse", "Freshsales journeys", "WhatsApp templates · SMS"],
    theme: "lavender",
    problem:
      "Several brands in one real estate group were messaging customers from scattered tools, with no single view of which emails worked, no shared unsubscribe list and customers sometimes receiving the wrong message for their stage.",
    built: [
      "One sequence library for every brand and stage, with separate sender domains and approved templates.",
      "Stage-based journeys for a mortgage programme, where decision emails depend only on the outcome the officer records.",
      "A 20-email win-back journey, nurture sequences on email and WhatsApp, and mixed journeys that stop on any reply.",
      "Per-email tracking of opens, clicks, replies and unsubscribes, with replies read back through SendGrid Inbound Parse and logged in the CRM.",
      "Three older sending apps migrated into one platform, keeping history, analytics and about 26,000 opt-outs.",
    ],
    results: [
      "Every brand runs its own journeys from one place, with one unsubscribe list.",
      "Weak emails are spotted against their own sequence average and rewritten.",
      "No customer receives a decision email that doesn't match their outcome.",
    ],
    stack: ["SendGrid", "Freshsales", "Freshmarketer", "WhatsApp templates", "Sendchamp SMS", "Node.js", "MongoDB", "HTML email"],
    demo: "/case-studies/lifecycle-email-journeys.html",
  },
  {
    slug: "kpi-task-platform",
    label: "Full-stack · Next.js",
    title: "KPI & Task Management Platform",
    summary:
      "A performance platform with Trello-style boards, RACI ownership, time tracking, KPI targets, exports and dashboards embedded in the CRM.",
    chips: ["Next.js · TypeScript", "Role-based access · Audit logs"],
    theme: "deep",
    problem:
      "Managers tracked tasks and KPIs in scattered tools, with no single view of who owned what, how long work took or whether targets were met.",
    built: [
      "Trello-style boards, lists and cards with RACI ownership instead of a single assignee.",
      "Mandatory due dates that feed automatic weekly and monthly hours tracking.",
      "KPI links on cards, with achieved values checked on the server against targets.",
      "CSV exports, workload views and department filters for heads and staff.",
      "Dashboards embedded in the CRM with live refresh and daily, weekly and monthly views.",
    ],
    results: [
      "One place for tasks, hours and KPI progress across departments.",
      "Management sees performance inside the CRM they already use.",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
  },
  {
    slug: "custom-real-estate-crm",
    label: "MERN · Custom CRM",
    title: "Custom Real Estate CRM",
    summary:
      "Co-built a CRM for estates, realtors and customers: territories, pipeline and deals, through quotation, reservation, allocation and sales agreement.",
    chips: ["Data modelling · REST APIs", "Role-based CRM access"],
    theme: "black",
    problem:
      "The business needed its own CRM that matched how real estate is actually sold: estates, products, territories, realtors and a long deal chain.",
    built: [
      "Database schema for territories, estates, products, channels, realtors and realtor companies.",
      "CRUD APIs and a role-based CRM access layer built first, so every route is protected.",
      "The deal chain: customer, pipeline, deal, quotation, reservation, allocation and sales agreement.",
    ],
    results: [
      "A clear, extendable foundation for an in-house CRM, built in a two-developer team.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Next.js"],
  },
  {
    slug: "lead-scoring",
    label: "Automation · Revenue ops",
    title: "Lead Scoring & Routing",
    summary:
      "A webhook service that grades every lead as Priority SQL, SQL, MQL or Nurture, writes the score back to the CRM and hands hot leads to sales first.",
    chips: ["Webhooks · Node.js · Render", "Auto tasks for SDRs"],
    theme: "white",
    problem:
      "Every lead was treated the same, so ready-to-buy clients waited behind people who were only browsing.",
    built: [
      "A CRM workflow that sends each new lead to a Node.js webhook service.",
      "Scoring from the form answers, with grades: 70+ Priority SQL, 50–69 SQL, 30–49 MQL, below 30 Nurture.",
      "Override rules that mark clearly ready buyers as SQL straight away.",
      "Score and grade written back to the CRM, with a follow-up task created for the SDR.",
    ],
    results: [
      "Sales sees the hottest leads first, with the score visible on every record.",
    ],
    stack: ["Node.js", "Express", "Freshsales API", "Render"],
  },
  {
    slug: "hr-system-rollout",
    label: "Implementation",
    title: "HR System Rollout",
    summary:
      "A new HR platform set up end to end: departments, approval routes, leave types and logins, with every member of staff onboarded.",
    chips: ["36 staff onboarded", "Vendor coordination"],
    theme: "lavender",
    problem:
      "The company was moving staff records, leave and approvals onto a new HR platform, and needed someone to set it up and get everyone using it.",
    built: [
      "Departments, approval routes and seven leave categories configured.",
      "Logins created for all 36 staff, with credentials sent by email.",
      "Bugs logged with the vendor's developers and tracked until each was fixed.",
      "Vendor training sessions coordinated for CRM, finance and HR modules.",
    ],
    results: ["All 36 staff onboarded and using self-service."],
    stack: ["HRMS configuration", "Vendor management", "Training"],
  },
  {
    slug: "client-websites",
    label: "Freelance · Frontend",
    title: "Client Portfolio Websites",
    summary:
      "Personal brand sites for marketing and tech professionals, designed from their briefs and deployed live.",
    chips: ["Next.js · Tailwind · Vercel"],
    theme: "night",
    problem: "Professionals needed a site that presents their work clearly and looks as good as their skills.",
    built: [
      "Written brief first, then design, then build in stages.",
      "Responsive Next.js and Tailwind sites, deployed on Vercel.",
    ],
    results: ["Live sites the clients use to share their work."],
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { group: "Backend & data", items: ["Node.js", "Express", "MongoDB & Mongoose", "REST APIs", "Webhooks", "SQL", "Python"] },
  { group: "Revenue operations", items: ["Lead routing", "Round robin", "Response-time rules", "MQL/SQL scoring", "Pipeline design", "Sales reporting"] },
  { group: "CRM & automation", items: ["Freshsales", "Freshchat", "Freshcaller", "Freshmarketer", "HubSpot", "Salesforce", "SendGrid"] },
  { group: "Deploy & tools", items: ["Git & GitHub", "Vercel", "Render", "Hostinger", "MongoDB Atlas", "Google Workspace"] },
  { group: "Business & people", items: ["Requirements & TRDs", "Process design", "User training", "Reporting", "Vendor management"] },
];

export const experience = [
  {
    when: "May 2026 – Present",
    role: "CRM Implementation Specialist",
    where: "Real estate development company, Lagos",
    text: "Run the company's CRM, sales and revenue systems: built the lead-conversion platform, scoring and routing, 32 automated sequences, KPI dashboards and the HR system rollout. Write requirement documents, coordinate vendors and train teams.",
  },
  {
    when: "Jan 2025 – Present",
    role: "Freelance Full-Stack Developer & CRM Consultant",
    where: "Self-employed, Lagos",
    text: "Build web apps and portfolio sites for clients, and set up CRM systems and integrations for small businesses.",
  },
  {
    when: "2025",
    role: "Education",
    where: "",
    text: "Diploma in Software Engineering, SQI College of ICT · BSc Microbiology & Industrial Biotechnology, Caleb University",
  },
];

export const process = [
  { step: "Listen", text: "Understand how the team works today and where it hurts." },
  { step: "Map", text: "Turn it into a clear process and a written spec." },
  { step: "Build", text: "Configure the tools or write the code, stage by stage." },
  { step: "Train", text: "Guides and sessions until the team uses it daily." },
  { step: "Measure", text: "Dashboards and reports that show what changed." },
];
