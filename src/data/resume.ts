export interface ProjectEntry {
  name: string;
  domain?: string;
  start: string;
  end: string;
  description: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  url: string;
  location: string;
  start: string;
  end: string;
  description: string;
  projects: ProjectEntry[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  location: string;
  year: string;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  year: string;
}

export const resume = {
  name: "Nahuel Moreno",
  title: "Salesforce AI Forward Deployed Engineer | Claude Architect",
  location: "Montevideo, Uruguay",
  email: "nahuelmoreno2904@gmail.com",
  photo: "/me.jpg",
  links: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/nahuel-moreno-6333961b9/",
    },
    { label: "GitHub", url: "https://github.com/nahumoore" },
    {
      label: "Trailblazer",
      url: "https://www.salesforce.com/trailblazer/nahuumore",
    },
  ],
  summary: [
    "Salesforce AI Forward Deployed Engineer at Neocol, embedding directly with enterprise customers to build production-grade Agentforce and Data Cloud solutions. Certified across the Salesforce platform (Architect, Consultant, and Developer tracks) and Anthropic's Claude.",
    "Passionate about AI beyond the day job, always tinkering with new agent frameworks and side projects to keep up with where the technology is heading. That curiosity is what pulled me from traditional Salesforce development into building AI-native solutions on the platform.",
  ],
  experience: [
    {
      role: "Salesforce Forward Deployed Engineer",
      company: "Neocol",
      url: "https://neocol.com",
      location: "Chicago, IL (Remote)",
      start: "Sep 2024",
      end: "Present",
      description:
        "Joined as a Senior Salesforce engineer on the innovation team, building AI demos that help sales close new deals. In parallel, staffed on client engagements that called for senior AI expertise. Every project below was built by me and shipped to production.",
      projects: [
        {
          name: "OpenAI",
          domain: "openai.com",
          start: "2026",
          end: "Present",
          description:
            "Developer and architect of an AI-powered partner site, live in production. Instead of Agentforce, every user search query is answered in real time via the ChatGPT API.",
        },
        {
          name: "Precisely",
          domain: "precisely.com",
          start: "2026",
          end: "2026",
          description:
            "Built and shipped to production the Service Contract Agent, letting sellers find service contracts through natural language: by expiration, product, serial number, or territory.",
        },
        {
          name: "NetHealth",
          domain: "nethealth.com",
          start: "2026",
          end: "2026",
          description:
            "Delivered to production a custom partner site with an Agentforce agent, backed by a custom Data Cloud (Data 360) integration to handle the use case's complexity.",
        },
        {
          name: "Ellucian",
          domain: "ellucian.com",
          start: "2026",
          end: "2026",
          description:
            "Built an account research agent with Agentforce and Data Cloud that briefs sales reps ahead of sales calls, now used in production.",
        },
        {
          name: "MissionBio",
          domain: "missionbio.com",
          start: "2026",
          end: "2026",
          description:
            "Shipped to production an opportunity digest agent that summarizes sales reps' opportunities and posts a weekly digest to Slack.",
        },
        {
          name: "Tricentis",
          domain: "tricentis.com",
          start: "2026",
          end: "2026",
          description:
            "Took a knowledge agent for the experience site from build to production, using messaging sessions, Agentforce, and Data 360.",
        },
      ],
    },
    {
      role: "Salesforce / OmniStudio Developer",
      company: "Arcsona",
      url: "https://arcsona.com",
      location: "Reno, NV (Remote)",
      start: "Jun 2021",
      end: "Sep 2024",
      description:
        "My first developer job, where I got certified and started working real client projects.",
      projects: [
        {
          name: "UHSM",
          domain: "uhsm.com",
          start: "2022",
          end: "2024",
          description:
            "Owned the claims health solution end-to-end, from architecture to production go-live: design, development, QA, DevOps, and client communication.",
        },
        {
          name: "Blue Shield of California",
          domain: "blueshieldca.com",
          start: "2021",
          end: "2022",
          description:
            "My first project as a developer/admin, managing permission sets, flows, and sharing settings.",
        },
      ],
    },
  ] satisfies ExperienceEntry[],
  certifications: [
    {
      name: "Claude Certified Architect – Foundations",
      issuer: "Anthropic",
      year: "2026",
    },
    { name: "Claude Code in Action", issuer: "Anthropic", year: "2026" },
    {
      name: "Salesforce Certified Platform Identity and Access Management Architect",
      issuer: "Salesforce",
      year: "2026",
    },
    {
      name: "Salesforce Certified Platform Development Lifecycle and Deployment Architect",
      issuer: "Salesforce",
      year: "2026",
    },
    {
      name: "Salesforce Certified Revenue Cloud Consultant",
      issuer: "Salesforce",
      year: "2025",
    },
    {
      name: "Salesforce Certified Data Cloud Consultant",
      issuer: "Salesforce",
      year: "2025",
    },
    { name: "Salesforce AI Specialist", issuer: "Salesforce", year: "2024" },
    { name: "Salesforce AI Associate", issuer: "Salesforce", year: "2024" },
    {
      name: "Salesforce Certified Developer II",
      issuer: "Salesforce",
      year: "2023",
    },
    {
      name: "Salesforce Certified JavaScript Developer I",
      issuer: "Salesforce",
      year: "2022",
    },
    {
      name: "Salesforce Certified Platform App Builder",
      issuer: "Salesforce",
      year: "2021",
    },
    {
      name: "Salesforce Certified OmniStudio Developer",
      issuer: "Salesforce",
      year: "2021",
    },
    {
      name: "Salesforce Certified Developer I",
      issuer: "Salesforce",
      year: "2021",
    },
  ] satisfies CertificationEntry[],
  education: [
    {
      degree: "Salesforce Developer & Architect",
      school: "Trailhead by Salesforce",
      location: "Online",
      year: "2021 – Present",
    },
    {
      degree: "Backend Engineering (Node.js, Express)",
      school: "Udemy",
      location: "Online",
      year: "2021",
    },
    {
      degree: "Databases & REST APIs (SQL, MongoDB)",
      school: "Udemy",
      location: "Online",
      year: "2021",
    },
    {
      degree: "Frontend Engineering (HTML, CSS, JavaScript)",
      school: "Plan Ceibal (Jóvenes a Programar)",
      location: "Uruguay",
      year: "2020",
    },
    {
      degree: "English, Advanced (C1)",
      school: "Anglo Palacio",
      location: "Montevideo, Uruguay",
      year: "2017 – 2020",
    },
  ] satisfies EducationEntry[],
};
