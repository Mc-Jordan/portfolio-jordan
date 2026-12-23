/**
 * Language-neutral site data. Copy lives in `messages/*.json` (interface) and
 * `content/cases.ts` (case studies).
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcjordan.cloud";

/** Commit the build came from. CI sets it; local builds show "local". */
export const buildSha = (process.env.NEXT_PUBLIC_COMMIT_SHA ?? "local").slice(
  0,
  7,
);

export const repoUrl = "https://github.com/Mc-Jordan/portfolio-jordan";

export const social = {
  email: "jordannandjo11@gmail.com",
  github: "https://github.com/Mc-Jordan",
  linkedin: "https://www.linkedin.com/in/jordan-nandjo",
} as const;

/**
 * Files the server writes next to the static site after each deploy and every
 * minute from Prometheus. Absent in local development unless you drop sample
 * files in `public/live/` (git-ignored).
 */
/**
 * Search engine ownership tokens, printed as <meta> tags. They are public by
 * design. Empty: no tag (the domain can also be verified by a DNS record).
 */
export const siteVerification = {
  google: "",
  bing: "",
};

export const liveEndpoints = {
  trace: "/live/trace.json",
  status: "/live/status.json",
} as const;

/** Month index from January 2020, so the timeline can place bars. */
export type YearMonth = `${number}-${number}`;

export type TimelineEntry = {
  id: string;
  kind: "work" | "school";
  from: YearMonth;
  /** Omit for an ongoing entry. */
  to?: YearMonth;
};

export const timeline: TimelineEntry[] = [
  { id: "katalys", kind: "work", from: "2026-12" },
  { id: "pkfokamRc", kind: "work", from: "2025-08", to: "2026-11" },
  { id: "chillo", kind: "work", from: "2025-04", to: "2025-10" },
  { id: "crmLtn", kind: "work", from: "2023-10", to: "2024-07" },
  { id: "pkfokamInstitute", kind: "school", from: "2024-08", to: "2026-08" },
  { id: "iut", kind: "school", from: "2022-09", to: "2023-07" },
  { id: "esset", kind: "school", from: "2020-10", to: "2022-07" },
];

/** Window drawn by the timeline: September 2020 to January 2027. */
export const timelineWindow = { from: "2020-09", to: "2027-01" } as const;

export const certifications = [
  {
    id: "kcna",
    name: "KCNA",
    issuer: "CNCF",
    date: "2026-08",
    // For structured data only.
    fullName: "KCNA: Kubernetes and Cloud Native Associate",
    issuerName: "Cloud Native Computing Foundation",
    category: "certification",
  },
  {
    id: "lfs250",
    name: "LFS250",
    issuer: "Linux Foundation",
    date: "2026-07",
    fullName: "LFS250: Kubernetes and Cloud Native Essentials",
    issuerName: "The Linux Foundation",
    category: "course",
  },
] as const;
