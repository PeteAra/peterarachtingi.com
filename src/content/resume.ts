export interface ResumeRole {
  title: string;
  company: string;
  dates: string;
  location: string;
  highlights: string[];
}

export interface ResumeSkillGroup {
  title: string;
  items: string;
}

export const resume = {
  name: "Peter M. Arachtingi",
  headline: "Full-Stack Software Engineer",
  focus: "Full-stack development, agentic systems, and production SaaS",
  email: "peterara89@gmail.com",
  phone: "+16122021030",
  phoneDisplay: "(612) 202-1030",
  linkedin: "https://www.linkedin.com/in/peter-arachtingi/",
  linkedinLabel: "linkedin.com/in/peter-arachtingi",
  website: "https://peterarachtingi.com",
  websiteLabel: "peterarachtingi.com",
  github: "https://github.com/PeteAra",
  githubLabel: "github.com/PeteAra",
  summary:
    "Full-stack software engineer with software work since 2017 and 3.5 years building a production B2B SaaS platform. Ships in C#, .NET, TypeScript, React, Next.js, Node.js, and SQL. At Altowav, built network-monitoring software that processes high-volume telemetry from customer radio networks across dozens of deployments, with sites running tens to hundreds of devices. Since January 2026, has delivered client and product applications and builds AI automation for small businesses, including a tool-using design consultant, blueprint scanning for Vivant Custom Woodcraft, and email and phone reception for Minnehaha Building Maintenance. Also evaluates model-written software for AI training programs, judging outputs against task rubrics.",
  experience: [
    {
      title: "Independent Software Engineer",
      company: "Peter Arachtingi Consulting",
      dates: "Jan 2026 – Present",
      location: "Minneapolis, MN",
      highlights: [
        "Delivered client and product applications in Next.js, React, and TypeScript, from requirements through launch and support, including direct booking, scheduling, an invite-only member app, and staff catalogs.",
        "Built a streaming AI design consultant for Vivant Custom Woodcraft with 4 read-only tools over the studio’s portfolio, materials, process, and services, so answers stay tied to catalog facts and a firm price stays with a human consultation.",
        "Building a decision-regulation harness for that consultant: the model may act only through approved tools, may not invent projects or quote a binding price, and must return commitment decisions to the shop.",
        "Building AI automation for Vivant Custom Woodcraft blueprint scanning, and for Minnehaha Building Maintenance email and phone reception, so intake does not depend on someone watching every drawing, message, and call.",
        "Shipped The Loony’Bin booking path end to end: guests request dates, the host approves, and Stripe collects payment after confirmation, with a host dashboard for requests, blocked dates, and a pontoon add-on.",
        "Shipped Spotra at spotra.dev with workspace calendars, shareable claim links, Google sign-in, and capacity-safe slot claims enforced in Postgres.",
        "Built Turnkey, a contractor catalog and validation desk covering 8 product modules, with trials and demand scoring before operational systems are built out.",
        "Replaced Minnehaha Building Maintenance’s Wix site with a Next.js site live at minnehaha-inc.com, including structured data, a sitemap, and quote requests delivered to the business inbox. Deployed client work on Vercel with Cloudflare DNS.",
      ],
    },
    {
      title: "AI Training Engineer (Contract)",
      company: "Handshake, DataAnnotation, Mercor, Begun, and Snorkel via RemoFirst",
      dates: "2026 – Present",
      location: "Remote",
      highlights: [
        "Contract AI training and evaluation on coding tasks across 5 expert platforms: Handshake, DataAnnotation, Mercor, Begun, and Snorkel, engaged through RemoFirst.",
        "Reviews model-written code and reasoning against the task rubric, checking correctness, missed constraints, and alignment with what the task actually asked.",
        "Applies production debugging and code-review judgment from SaaS and client systems when a plausible model answer still fails the spec.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Altowav",
      dates: "Aug 2023 – Jan 2026",
      location: "Bloomington, MN",
      highlights: [
        "Built and maintained a B2B network-monitoring SaaS platform used across dozens of customer deployments, with sites running tens to hundreds of radio devices.",
        "Led the frontend rewrite in React and owned the product UI: dashboards, real-time telemetry charts, maps, and device-management workflows for engineers and field technicians.",
        "Wrote backend services in C# and SQL for API polling, telemetry ingestion, and alerting, and designed PostgreSQL and TimescaleDB models for high-volume time-series data.",
        "Built a link-budget calculator for field technicians by adapting a Python calculation model to updated radio metrics and plotting the resulting distance ranges in the app.",
        "Implemented authentication, input validation, and secure REST APIs following OWASP guidance; managed client-side API state and caching with TanStack Query.",
        "Shipped through Azure DevOps CI/CD and Docker-based environments, configured Nginx reverse-proxy routing, and worked in Agile sprints with Jira and peer code review.",
      ],
    },
    {
      title: "Frontend Developer (Contract)",
      company: "Kwikbit",
      dates: "Jul 2023 – Dec 2023",
      location: "Edina, MN",
      highlights: [
        "Built responsive React interfaces for network-monitoring applications, turning design mockups into reusable components.",
        "Improved visual consistency, usability, and cross-browser compatibility; the contract led to a full-time software role.",
      ],
    },
    {
      title: "Freelance Web Developer",
      company: "Self-Employed",
      dates: "Jan 2021 – Jan 2023",
      location: "Minneapolis, MN",
      highlights: [
        "Designed and built responsive websites for small businesses and individuals using HTML, CSS, and JavaScript.",
        "Ran each project end to end: requirements, UI design, development, hosting and domain setup, launch, and maintenance.",
      ],
    },
    {
      title: "Frontend Developer (Part-Time)",
      company: "Minnehaha Building Maintenance",
      dates: "May 2017 – Dec 2021",
      location: "St. Paul, MN",
      highlights: [
        "Developed SopheakPro, building pages in HTML and CSS and connecting them to Python application logic.",
        "Wrote the SQL queries and handled the database work behind the product’s stored data.",
      ],
    },
  ] satisfies ResumeRole[],
  skills: [
    {
      title: "Languages",
      items: "C#, TypeScript, JavaScript, SQL, Python",
    },
    {
      title: "Frontend",
      items:
        "React, Next.js, TanStack Query, Tailwind CSS, Framer Motion, data visualization, accessibility (WCAG)",
    },
    {
      title: "Backend & Data",
      items:
        ".NET, Node.js, Express, REST APIs, authentication, Stripe, PostgreSQL, TimescaleDB, Supabase, Neon",
    },
    {
      title: "AI systems",
      items:
        "Vercel AI SDK, tool-calling agents, grounded assistants, decision constraints, model evaluation, rubric-based review",
    },
    {
      title: "Cloud & Tools",
      items:
        "Azure DevOps, Docker, GitHub Actions, Vercel, Cloudflare, Nginx, Git, Jira, Cursor, Claude Code",
    },
  ] satisfies ResumeSkillGroup[],
  education: [
    "Dunwoody College of Technology — Associate of Applied Science, Web Development — Minneapolis, MN",
    "Saint Paul College — Associate of Science, Computational Science, 2021 — Saint Paul, MN",
  ],
};
