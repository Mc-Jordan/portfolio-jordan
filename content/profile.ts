/**
 * Language-neutral portfolio data.
 *
 * Anything translatable (titles, descriptions, prose) lives in `messages/*.json`
 * and is looked up by the ids declared here. Keep this file free of copy.
 */

export const GITHUB_USER = "Mc-Jordan";

export const social = {
  github: "https://github.com/Mc-Jordan",
  linkedin: "https://www.linkedin.com/in/jordan-nandjo",
  email: "jordannandjo11@gmail.com",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jordan-nandjo.vercel.app";

/**
 * Portrait shown in the About section and referenced by the `Person` JSON-LD.
 *
 * To enable: drop a square image (600×600 or larger) in `public/` and set
 * `src` to its path, e.g. `/jordan-nandjo.jpg`. Leave it `null` and the About
 * section renders text-only — no broken image, no reserved gap.
 */
export const avatar: { src: string; width: number; height: number } | null = {
  src: "/jordan-nandjo.jpg",
  width: 300,
  height: 300,
};

export type ProjectCategory = "fullstack" | "backend" | "devops" | "frontend";

export type Project = {
  /** Matches the key under `projects.items` in the message files. */
  id: string;
  /** Public source. Absent for professional work with a closed codebase. */
  repo?: string;
  /** Live product or listing. */
  site?: string;
  stack: string[];
  categories: ProjectCategory[];
  featured: boolean;
  /** Shipped professionally rather than built for practice. */
  production?: boolean;
};

export const projects: Project[] = [
  {
    id: "kanu",
    site: "https://think-tank-kanu.com",
    stack: ["Java", "Spring Boot", "Microservices", "Apache Kafka", "Docker"],
    categories: ["fullstack", "backend", "devops"],
    featured: true,
    production: true,
  },
  {
    id: "sara",
    site: "https://play.google.com/store/apps/details?id=com.sara.customer",
    stack: ["GitLab CI", "Docker", "RocketMQ", "Nexus", "SonarQube"],
    categories: ["devops"],
    featured: true,
    production: true,
  },
  {
    id: "portail-stages",
    repo: "https://github.com/Mc-Jordan/portail-stages",
    stack: ["Spring Boot", "Next.js 14", "TypeScript", "PostgreSQL"],
    categories: ["fullstack", "backend", "frontend"],
    featured: true,
  },
  {
    id: "mediclinic",
    repo: "https://github.com/Mc-Jordan/mediclinic",
    stack: ["Spring Boot", "Angular 17", "TypeScript", "PostgreSQL"],
    categories: ["fullstack", "backend", "frontend"],
    featured: true,
  },
  {
    id: "gestion-notes-etudiants",
    repo: "https://github.com/Mc-Jordan/gestion-notes-etudiants",
    stack: ["Spring Boot", "Angular 17", "TypeScript"],
    categories: ["fullstack", "backend", "frontend"],
    featured: true,
  },
  {
    id: "portail-inscription",
    repo: "https://github.com/Mc-Jordan/portail-inscription",
    stack: ["Spring Boot", "Angular 17", "PostgreSQL"],
    categories: ["fullstack", "backend"],
    featured: true,
  },
  {
    id: "forum-de-discussion",
    repo: "https://github.com/Mc-Jordan/forum-de-discussion",
    stack: ["Spring Boot", "Spring Security", "JWT", "PostgreSQL"],
    categories: ["backend"],
    featured: true,
  },
  {
    id: "kfokam48-users",
    repo: "https://github.com/Mc-Jordan/kfokam48-Users",
    stack: ["Spring Boot", "Spring Security", "JWT", "Docker"],
    categories: ["backend"],
    featured: true,
  },
  {
    id: "kfokam48-inventaire",
    repo: "https://github.com/Mc-Jordan/kfokam48-Inventaire",
    stack: ["Spring Boot", "Java 21", "PostgreSQL", "Docker"],
    categories: ["backend"],
    featured: false,
  },
  {
    id: "kfokam48-blog",
    repo: "https://github.com/Mc-Jordan/kfokam48-Blog",
    stack: ["Spring Boot", "Java 21", "PostgreSQL", "Docker"],
    categories: ["backend"],
    featured: false,
  },
  {
    id: "kfokam48-conversion",
    repo: "https://github.com/Mc-Jordan/kfokam48-Conversion",
    stack: ["Spring Boot", "Java 21", "REST"],
    categories: ["backend"],
    featured: false,
  },
  {
    id: "azure-devops-bootcamp",
    repo: "https://github.com/Mc-Jordan/azure-devops-bootcamp-zero-a-expert",
    stack: ["Terraform", "Azure DevOps", "CI/CD"],
    categories: ["devops"],
    featured: false,
  },
];

export const projectCategories: ProjectCategory[] = [
  "fullstack",
  "backend",
  "frontend",
  "devops",
];

/** `icon` values are lucide-react component names, resolved in the Skills section. */
export type SkillGroup = {
  id: string;
  icon: "Server" | "Layout" | "Container" | "Database";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    icon: "Server",
    items: [
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST API",
      "Microservices",
      "Apache Kafka",
      "RocketMQ",
      "Event-driven architecture",
      "JWT",
      "OpenAPI / Swagger",
    ],
  },
  {
    id: "frontend",
    icon: "Layout",
    items: [
      "Angular 17",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "RxJS",
      "HTML / CSS",
    ],
  },
  {
    id: "devops",
    icon: "Container",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Terraform",
      "GitLab CI",
      "Azure DevOps",
      "GitHub Actions",
      "SonarQube",
      "Nexus",
      "CI/CD",
      "Linux",
    ],
  },
  {
    id: "data",
    icon: "Database",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL",
      "JDBC",
      "Database design",
      "Migrations",
    ],
  },
];

/**
 * Journey entries, most recent first within each group.
 *
 * Titles, organisations, dates and descriptions all live in
 * `messages/*.json` under `journey.items.<id>` — dates included, because
 * "Apr 2025 — Present" and "avr. 2025 — aujourd'hui" are different strings.
 */
export type JourneyKind = "work" | "education";

export type JourneyEntry = {
  id: string;
  kind: JourneyKind;
};

export const journey: JourneyEntry[] = [
  { id: "pkfokam-research", kind: "work" },
  { id: "chillo-tech", kind: "work" },
  { id: "crm-ltn", kind: "work" },
  { id: "pkfokam", kind: "education" },
  { id: "iut-fv", kind: "education" },
  { id: "esset", kind: "education" },
];
