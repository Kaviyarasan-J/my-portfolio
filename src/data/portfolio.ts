export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
}

export interface WritingItem {
  id: string;
  date: string;
  title: string;
  readTime: string;
  excerpt: string;
  url: string;
}

export interface CapabilityGroup {
  title: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

/**
 * Single source of truth for all portfolio copy and links.
 * Replace the placeholder project, experience, and writing entries with your own.
 */
export const PORTFOLIO = {
  name: "Kaviyarasan J",
  shortName: "Kaviyarasan",
  monogram: "KJ",
  domain: "kaviyarasanj.com",
  siteUrl: "https://kaviyarasanj.com",
  email: "hello@kaviyarasanj.com",
  location: "India · IST",
  availability: {
    active: true,
    label: "Available for select roles & projects",
  },
  role: "Software Engineer",
  headline: {
    before: "Building thoughtful software & ",
    italic: "enduring",
    after: " digital products.",
  },
  intro:
    "I’m Kaviyarasan J, a software engineer focused on crafting fast, resilient web applications with clean architecture and calm, intentional interfaces.",
  about: [
    "I care deeply about the seam between engineering rigor and visual restraint—turning complex requirements into software that feels effortless to use and straightforward to maintain.",
    "Across the stack, I gravitate toward clear type systems, observable APIs, thoughtful performance budgets, and design details that respect the reader’s attention.",
    "Update these paragraphs in src/data/portfolio.ts with your story, background, and what kind of work excites you next.",
  ],
  resumeUrl: "", // Optional: add "/resume.pdf" after placing your PDF in /public/resume.pdf
  socials: [
    {
      label: "GitHub",
      handle: "@kaviyarasanj",
      href: "https://github.com",
    },
    {
      label: "LinkedIn",
      handle: "in/kaviyarasanj",
      href: "https://linkedin.com",
    },
    {
      label: "X / Twitter",
      handle: "@kaviyarasanj",
      href: "https://x.com",
    },
  ] satisfies SocialLink[],
  capabilities: [
    {
      title: "Frontend & Interface",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Accessibility"],
    },
    {
      title: "Backend & Systems",
      items: ["Node.js", "REST & GraphQL", "PostgreSQL", "Redis", "API Design"],
    },
    {
      title: "Infrastructure & Quality",
      items: ["Vercel", "Docker", "CI/CD", "Automated Testing", "Observability"],
    },
  ] satisfies CapabilityGroup[],
  projects: [
    {
      id: "project-one",
      index: "01",
      title: "Meridian Workspace",
      tagline: "A calm project hub for distributed engineering teams.",
      year: "2026",
      role: "Full-Stack Engineer",
      category: "Web Application",
      summary:
        "Placeholder case study — replace with one of your flagship projects. Designed to keep async planning concise with keyboard-first navigation, instant filtering, and real-time updates.",
      highlights: [
        "Built end-to-end with Next.js App Router, TypeScript, and PostgreSQL.",
        "Cut median page transitions to sub-100ms using streaming and smart caching.",
        "Shipped full keyboard navigation and WCAG AA contrast across light and dark modes.",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      liveUrl: "https://kaviyarasanj.com",
      repoUrl: "https://github.com",
    },
    {
      id: "project-two",
      index: "02",
      title: "Ledger API",
      tagline: "Idempotent billing & event pipeline built for reliability.",
      year: "2025",
      role: "Backend Engineer",
      category: "Systems & API",
      summary:
        "Placeholder case study — swap with a backend or systems project. A structured API layer for handling webhooks, retries, and audit logs with deterministic state transitions.",
      highlights: [
        "Implemented idempotency keys and exponential backoff retry queues.",
        "Added structured logging, request tracing, and automated integration tests.",
        "Maintained predictable p95 latency under burst webhook traffic.",
      ],
      stack: ["Node.js", "TypeScript", "Redis", "Docker"],
      repoUrl: "https://github.com",
    },
    {
      id: "project-three",
      index: "03",
      title: "Folio Notes",
      tagline: "Minimal Markdown publishing tool with editorial typography.",
      year: "2025",
      role: "Design & Engineering",
      category: "Developer Tool",
      summary:
        "Placeholder case study — replace with a tool, library, or side project you built. Focused on distraction-free writing, instant static generation, and crisp reading ergonomics.",
      highlights: [
        "Authored a zero-runtime MDX pipeline with syntax highlighting and TOC generation.",
        "Designed a responsive editorial reading layout with optical font sizing.",
        "Achieved perfect Lighthouse scores across performance, SEO, and accessibility.",
      ],
      stack: ["React", "MDX", "Tailwind CSS", "Vercel"],
      liveUrl: "https://kaviyarasanj.com",
      repoUrl: "https://github.com",
    },
    {
      id: "project-four",
      index: "04",
      title: "Pulse Monitor",
      tagline: "Lightweight uptime & latency dashboard for indie deployments.",
      year: "2024",
      role: "Solo Builder",
      category: "Observability",
      summary:
        "Placeholder case study — swap in another project you're proud of. Tracks endpoint health across regions with concise email alerts and historical response-time charts.",
      highlights: [
        "Scheduled lightweight probes with configurable alert thresholds.",
        "Built compact status pages designed to load cleanly on any connection.",
        "Reduced false-positive alerts via multi-check confirmation windows.",
      ],
      stack: ["TypeScript", "Edge Functions", "SQLite", "Tailwind CSS"],
      repoUrl: "https://github.com",
    },
  ] satisfies Project[],
  experience: [
    {
      id: "exp-one",
      role: "Software Engineer",
      company: "Your Current Company",
      location: "Remote / City",
      period: "2024 — Present",
      summary:
        "Placeholder entry — describe your current role, product scope, and the systems or features you own.",
      achievements: [
        "Highlight a measurable product, performance, or reliability win here.",
        "Mention cross-functional collaboration or architecture decisions you led.",
      ],
    },
    {
      id: "exp-two",
      role: "Frontend / Full-Stack Developer",
      company: "Previous Company",
      location: "City, Country",
      period: "2022 — 2024",
      summary:
        "Placeholder entry — summarize your prior engineering experience and core technical contributions.",
      achievements: [
        "Built reusable UI components and improved delivery speed across teams.",
        "Reduced bugs and regressions with automated testing and clearer API contracts.",
      ],
    },
  ] satisfies ExperienceItem[],
  writing: [
    {
      id: "note-one",
      date: "Dec 2026",
      title: "Notes on building quiet, fast interfaces",
      readTime: "4 min read",
      excerpt:
        "Why typography, whitespace, and predictable motion outlast heavy visual trends.",
      url: "#contact",
    },
    {
      id: "note-two",
      date: "Oct 2026",
      title: "Shipping a custom domain and email stack for $0",
      readTime: "5 min read",
      excerpt:
        "A practical setup guide using Vercel, Cloudflare Email Routing, and clean DNS records.",
      url: "#contact",
    },
  ] satisfies WritingItem[],
};
