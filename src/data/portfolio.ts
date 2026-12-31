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
  note?: string;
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

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface MetricItem {
  value: string;
  label: string;
  context: string;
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

export const PORTFOLIO = {
  name: "Kaviyarasan Jayavel",
  shortName: "Kaviyarasan J",
  monogram: "KJ",
  domain: "kaviyarasanj.com",
  siteUrl: "https://kaviyarasanj.com",
  email: "hello@kaviyarasanj.com",
  directEmail: "j.kaviyarasancse@gmail.com",
  location: "Bengaluru, India · IST",
  photoUrl: "/profile.jpg",
  photoAlt: "Portrait of Kaviyarasan Jayavel",
  availability: {
    active: true,
    label: "Software Systems Engineer 2 · HP Inc",
  },
  role: "Software Systems Engineer 2",
  headline: {
    before: "Engineering intelligent systems & ",
    italic: "resilient",
    after: " software.",
  },
  intro:
    "I’m Kaviyarasan Jayavel, a Software Systems Engineer at HP Inc in Bengaluru. I build production AI pipelines, full-stack products, and cloud backends across AWS, GCP, and modern web platforms.",
  about: [
    "Over the past three years at HP Inc, I’ve worked from R&D intern through Software Systems Engineer 2—shipping features inside HP Print AI, architecting location-aware B2C services for GetMyPrints, and building secure backend infrastructure for B2B products.",
    "I enjoy solving messy, high-leverage engineering problems end to end: deconstructing email parsing pipelines, designing geohashed ranking algorithms, writing crisp APIs, and turning raw telemetry into dashboards that save teams hours every week.",
    "My toolkit spans Java, TypeScript, Python, and Dart across backend systems, web and mobile interfaces, cloud architecture (AWS & GCP), and applied LLM workflows.",
  ],
  resumeUrl: "/resume.pdf",
  metrics: [
    {
      value: "75%",
      label: "Faster email processing",
      context: "Predictive-parsing model · HP Print AI",
    },
    {
      value: "50%",
      label: "Performance gain",
      context: "Email pipeline improvements exiting beta",
    },
    {
      value: "90%",
      label: "Printer match success",
      context: "Geohashed Print Score Algorithm",
    },
    {
      value: "80%",
      label: "Less manual analysis",
      context: "BigQuery + Looker analytics suite",
    },
  ] satisfies MetricItem[],
  socials: [
    {
      label: "GitHub",
      handle: "github.com/Kaviyarasan-J",
      href: "https://github.com/Kaviyarasan-J",
    },
    {
      label: "LinkedIn",
      handle: "in/kaviyarasan-j-6b15a7211",
      href: "https://www.linkedin.com/in/kaviyarasan-j-6b15a7211",
    },
    {
      label: "Direct Gmail",
      handle: "j.kaviyarasancse@gmail.com",
      href: "mailto:j.kaviyarasancse@gmail.com",
    },
  ] satisfies SocialLink[],
  capabilities: [
    {
      title: "Languages",
      items: ["Java", "TypeScript", "JavaScript", "Python", "Dart", "C/C++", "SQL", "NoSQL"],
    },
    {
      title: "Frameworks & Platforms",
      items: [
        "Spring Boot",
        "React",
        "Node.js",
        "Express.js",
        "Flutter",
        "GraphQL",
        "MongoDB",
        "Firebase",
        "Docker",
        "Appsmith",
      ],
    },
    {
      title: "Cloud, Data & AI",
      items: [
        "AWS (EC2, RDS, S3, VPC, IAM, Textract, QuickSight)",
        "GCP (BigQuery, Looker, Cloud Functions, Analytics)",
        "Azure Document Intelligence",
        "LLMs",
      ],
    },
  ] satisfies CapabilityGroup[],
  projects: [
    {
      id: "hp-print-ai",
      index: "01",
      title: "HP Print AI",
      tagline: "Intelligent email parsing, browser extensions, and driver integrations.",
      year: "2023—26",
      role: "Software Systems Engineer 2",
      category: "Production AI · HP Inc",
      summary:
        "Core contributor on Industry’s First Intelligent Print Experience at HP Inc. Focused on email deconstruction, predictive parsing, pipeline reliability, and AI-powered browser and printer driver workflows.",
      highlights: [
        "Resolved critical defects and redesigned segments of the email processing pipeline, boosting performance by 50% and parsing accuracy to help exit beta.",
        "Proposed and contributed a predictive-parsing model for email features that reduced processing time by 75%.",
        "Built browser extensions and printer driver integrations that streamlined common print tasks with fewer user steps.",
      ],
      stack: ["LLMs", "Python", "Java", "TypeScript", "Browser Extensions"],
      note: "Proprietary production product at HP Inc — architectural details summarized at a high level.",
    },
    {
      id: "getmyprints",
      index: "02",
      title: "GetMyPrints",
      tagline: "B2C “Uberization of Print” marketplace with geohashed printer routing.",
      year: "2024",
      role: "Full-Stack & Cloud Engineer",
      category: "B2C Platform · HP Inc",
      summary:
        "Contributed across frontend, backend, cloud infrastructure, and product design to connect customers, print jobbers, and logistics partners on a unified B2C platform.",
      highlights: [
        "Engineered the Print Score Algorithm analyzing printer load, range, and device status — achieving a 90% success rate while reducing delivery costs.",
        "Used geohashing for fast nearest-printer retrieval and integrated Google Maps APIs for location-based workflows.",
        "Designed event schemas and built Looker dashboards backed by Google Analytics and BigQuery, cutting manual analysis time by 80%.",
      ],
      stack: ["BigQuery", "Looker", "Google Maps API", "Geohashing", "Cloud"],
      note: "Internal product initiative at HP Inc.",
    },
    {
      id: "pariksha-kavach",
      index: "03",
      title: "Pariksha Kavach",
      tagline: "B2B platform for securing exam question papers with cloud & blockchain concepts.",
      year: "2024",
      role: "Backend & Cloud Engineer",
      category: "B2B Security · HP Inc",
      summary:
        "Helped build a B2B application designed to protect sensitive exam question papers from unauthorized access, owning backend services, cloud infrastructure, and data schema design.",
      highlights: [
        "Designed relational and security-oriented schemas aligned with tamper-evident distribution flows.",
        "Configured backend services and cloud infrastructure to support reliable B2B access controls.",
        "Applied foundational blockchain concepts to strengthen auditability and paper integrity.",
      ],
      stack: ["Backend", "Cloud Infrastructure", "Schema Design", "Blockchain"],
      note: "B2B product built during tenure at HP Inc.",
    },
    {
      id: "video-printing",
      index: "04",
      title: "Video Printing",
      tagline: "Hackathon MVP converting video frames into crisp, printable images.",
      year: "2024",
      role: "Hackathon Builder",
      category: "HP Hackathon MVP",
      summary:
        "Built during an HP Hackathon to streamline extracting high-utility moments from video into print-ready images without tedious manual screenshot workflows.",
      highlights: [
        "Shipped a working end-to-end MVP within hackathon timelines.",
        "Reduced manual frame capture time by 70% through automated frame conversion.",
      ],
      stack: ["Python", "Image Processing", "MVP"],
      note: "HP Hackathon project.",
    },
    {
      id: "recipe-generator",
      index: "05",
      title: "Recipe Generator",
      tagline: "Deep-learning app predicting ingredients, dish titles, and recipes from food photos.",
      year: "2023",
      role: "ML & App Developer",
      category: "Computer Vision",
      summary:
        "Developed an image-processing application that accepts a photograph of food, predicts its ingredients via deep learning, and suggests both the dish title and step-by-step recipe.",
      highlights: [
        "Combined image classification and ingredient prediction to move from raw photo to structured recipe output.",
        "Built an end-to-end user flow from photo capture through dish identification and cooking instructions.",
      ],
      stack: ["Python", "Deep Learning", "Image Processing"],
      repoUrl: "https://github.com/Kaviyarasan-J",
    },
  ] satisfies Project[],
  experience: [
    {
      id: "hp-sse2",
      role: "Software Systems Engineer 2",
      company: "HP Inc",
      location: "Bengaluru, India",
      period: "Jun 2026 — Present",
      summary:
        "Driving reliability, solution design, and performance improvements across HP Print AI’s email processing pipeline.",
      achievements: [
        "Collaborated across teams to identify, triage, and resolve critical defects in the email processing pipeline.",
        "Increased pipeline performance by 50% while improving parsing accuracy, enabling HP Print AI to exit beta.",
      ],
    },
    {
      id: "hp-sse",
      role: "Software Systems Engineer",
      company: "HP Inc",
      location: "Bengaluru, India",
      period: "Jun 2023 — May 2026",
      summary:
        "Worked across HP Print AI, GetMyPrints, and Pariksha Kavach spanning AI parsing, full-stack development, cloud infrastructure, and analytics.",
      achievements: [
        "Contributed to email deconstruction and proposed a predictive-parsing model for HP Print AI, cutting processing time by 75%.",
        "Developed browser extensions and printer driver integrations enabling AI-powered print workflows with fewer user interaction steps.",
        "Built the geohashed Print Score Algorithm for GetMyPrints (90% success rate) with Google Maps API integration and lowered delivery costs.",
        "Designed event schemas and developed Looker dashboards powered by Google Analytics and BigQuery, reducing manual analysis time by 80%.",
        "Supported Pariksha Kavach backend, cloud infrastructure, and schema design for securing exam question papers.",
      ],
    },
    {
      id: "hp-intern",
      role: "Research & Development Intern",
      company: "HP Inc",
      location: "Bengaluru, India",
      period: "Feb 2023 — Jun 2023",
      summary:
        "Owned internal tooling and concurrent data-collection workflows supporting engineering migration processes.",
      achievements: [
        "Independently designed, built, and integrated Appsmith dashboards linking APIs and databases, reducing manual migration work by 70%.",
        "Cut data collection time by 40% via multi-threaded concurrent API retrieval.",
      ],
    },
    {
      id: "zoho-intern",
      role: "Summer Intern",
      company: "Zoho",
      location: "Remote",
      period: "May 2022 — Jun 2022",
      summary:
        "Built a console-based train reservation system grounded in clean object-oriented design principles.",
      achievements: [
        "Implemented booking, cancellation, and seat-allocation workflows with structured state and data management.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      id: "sece",
      degree: "B.E. in Computer Science and Engineering",
      institution: "Sri Eshwar College of Engineering",
      period: "Aug 2019 — Jun 2023",
      score: "CGPA: 8.11 / 10",
    },
  ] satisfies EducationItem[],
};
