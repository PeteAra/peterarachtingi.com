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
  email: "peterara89@gmail.com",
  phone: "6122021030",
  phoneDisplay: "(612) 202-1030",
  linkedinLabel: "in/peter-arachtingi",
  githubLabel: "github.com/peteara",
  summary:
    "Full-stack software developer with 5+ years building production web applications and commercial SaaS platforms. Specializes in backend services in C# and SQL, Azure DevOps-based CI/CD workflows, and React-based front ends with real-time data visualization. Proven track record integrating proprietary hardware, APIs, and time-series data into polished, customer-facing applications. Experienced owning features end-to-end in Agile, client-driven environments, and distributed engineering teams.",
  experience: [
    {
      title: "Freelance Web Developer",
      company: "Self Employed",
      dates: "January 2026 – Present",
      location: "Minneapolis",
      highlights: [
        "Designed and developed responsive web applications and marketing websites for small businesses and personal clients using React, JavaScript, HTML, CSS, and Tailwind.",
        "Translated client needs into functional UI/UX designs, focusing on usability, mobile responsiveness, and clean visual structure.",
        "Deployed and maintained websites using modern hosting workflows, ensuring performance, reliability, and SEO-friendly structure.",
        "Utilized AI-assisted development tools (e.g., Claude AI, Cursor IDE) to accelerate prototyping, streamline debugging, and refine UI/UX for small business clients.",
        "Independently managed project scope, timelines, and delivery from initial requirements through production deployment.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Altowav",
      dates: "August 2023 – January 2026",
      location: "Bloomington, MN",
      highlights: [
        "Built and scaled a commercial network-monitoring platform supporting dozens of customer deployments and radio networks ranging from tens to hundreds of devices per site, designing and implementing backend services in C# and SQL for API polling, telemetry ingestion, alerting, and TimescaleDB data models for high-volume time-series data.",
        "Used Azure DevOps for CI/CD pipelines and Jira for sprint planning and work tracking in an Agile environment, contributing across the full stack from backend services through UI.",
        "Leveraged AI-assisted tools (e.g., Claude AI) to optimize backend logic, enhance debugging workflows, and ensure scalable API integrations.",
        "Led the front-end modernization of the product, delivering a clean, intuitive, data-rich UI in React and JavaScript for engineers and customer technicians to monitor radio health and network performance.",
        "Developed real-time dashboards, interactive charts, and map-based visualizations to display live and historical telemetry.",
        "Designed and implemented secure API practices including input validation, authentication flows, and OWASP-aware backend development in C#.",
        "Collaborated in peer code reviews and iterative testing workflows within Azure DevOps to maintain production quality and deployment reliability.",
      ],
    },
    {
      title: "Independent Web Developer (Freelance)",
      company: "Self Employed",
      dates: "January 2021 – January 2023",
      location: "Minneapolis, MN",
      highlights: [
        "Designed and built custom, responsive websites for small businesses and individuals using modern web technologies.",
        "Implemented full website delivery from design through deployment, including UI/UX, hosting configuration, and client handoff.",
        "Worked directly with clients to gather requirements, translate business needs into technical solutions, and deliver production-ready sites.",
      ],
    },
  ] satisfies ResumeRole[],
  education: {
    degree: "Web Development Associate of Applied Science",
    school: "Dunwoody",
    location: "Minneapolis",
    year: "2021",
  },
  skills: [
    {
      title: "Languages",
      items: "C#, SQL, JavaScript, TypeScript, Python, HTML, CSS",
    },
    {
      title: "Backend",
      items:
        "REST APIs, API Integration, Background Services, Data Modeling, Telemetry & Metrics Ingestion, Time-Series Data Processing",
    },
    {
      title: "Databases",
      items:
        "TimescaleDB, PostgreSQL, PGAdmin, SQL Schema Design, Database Migrations",
    },
    {
      title: "DevOps & Infrastructure",
      items:
        "Azure, Azure DevOps (CI/CD), Docker, Nginx (streaming & routing), Service Configuration, Environment Management",
    },
    {
      title: "Frontend",
      items:
        "React, Tailwind CSS, Bootstrap, React-Bootstrap, Responsive UI Design, Data Visualization, Interactive Dashboards, Accessibility (WCAG)",
    },
    {
      title: "Tools & Workflow",
      items:
        "Git, Slack, Jira, Agile/Scrum, CI/CD Concepts, Debugging & Performance Tuning",
    },
    {
      title: "LLMs",
      items:
        "Cursor IDE (AI-assisted full-stack development), Claude AI (debugging, refactoring, architecture assistance), vLLM",
    },
    {
      title: "Testing",
      items: "Peer review, debugging, CI/CD workflows",
    },
    {
      title: "Security",
      items: "OWASP awareness, input validation, secure API integration",
    },
  ] satisfies ResumeSkillGroup[],
};
