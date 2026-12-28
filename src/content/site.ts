import type { SiteConfig, NavLink } from "@/types";

export const site: SiteConfig = {
  name: "Peter Arachtingi",
  title: "Full-Stack Software Engineer",
  description:
    "Full-stack software engineer building modern web applications, SaaS products, and AI-powered business solutions that help businesses grow.",
  heroTagline:
    "Building modern web applications, SaaS products, and AI-powered business solutions.",
  heroHighlights: [
    "Custom Software",
    "Modern Web Applications",
    "AI Integrations",
  ],
  shortBio: "Building software that helps businesses grow.",
  aboutBio:
    "I help small businesses and founders get online with websites and software that look credible, get found, and convert. I have done software work since 2017, including 3.5 years building a production B2B SaaS platform. With modern AI-assisted workflows, I move fast without sacrificing quality. Clean architecture, thoughtful UX, and measurable results.",
  email: "peterara89@gmail.com",
  linkedin: "https://www.linkedin.com/in/peter-arachtingi/",
  github: "https://github.com/PeteAra",
  url: "https://peterarachtingi.com",
  ogImage: "/opengraph-image",
};

export const navLinks: NavLink[] = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  // { label: "Skills", href: "/#skills" },
];

export const footerLinks: NavLink[] = [
  ...navLinks,
  { label: "Resume", href: "/peter-resume.html" },
];
