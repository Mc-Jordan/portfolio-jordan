import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { certifications, siteUrl, social } from "@/content/site";

/**
 * Metadata and structured data shared by every page. Each page passes its own
 * path, so canonical, hreflang and Open Graph URLs always point at that page
 * and not at the home page inherited from the layout.
 */

const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

export const siteName = "Jordan Nandjo";

/** Absolute URL of a localized path such as "/work/sara/". */
export function pageUrl(locale: Locale, path: string) {
  return `${siteUrl}/${locale}${path}`;
}

type PageMetadata = {
  locale: Locale;
  /** Path after the locale, with leading and trailing slash: "/", "/work/sara/". */
  path: string;
  title: string;
  description: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  /** Card for pages without an opengraph-image file of their own. */
  image?: string;
};

export function pageMetadata({ locale, path, title, description, type = "website", noindex, image }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type,
      url: pageUrl(locale, path),
      siteName,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      ...(type === "article" ? { authors: [`${siteUrl}/${locale}/`] } : {}),
      ...(type === "profile" ? { firstName: "Jordan", lastName: "Nandjo" } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------- Structured data (schema.org, JSON-LD) ---------- */

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Site-wide graph: the person and the site, referenced by @id from pages. */
export function siteGraph(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: siteName,
        inLanguage: [...routing.locales],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Jordan Nandjo",
        givenName: "Jordan",
        familyName: "Nandjo",
        url: pageUrl(locale, "/"),
        image: `${siteUrl}/jordan-nandjo.jpg`,
        description,
        jobTitle: "DevOps & Platform Engineer",
        worksFor: { "@type": "Organization", name: "KATALYS S.A." },
        email: `mailto:${social.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Yaoundé", addressCountry: "CM" },
        knowsLanguage: ["fr", "en"],
        knowsAbout: [
          "DevOps",
          "Platform engineering",
          "CI/CD",
          "GitLab CI",
          "GitHub Actions",
          "Docker",
          "Kubernetes",
          "Terraform",
          "Prometheus",
          "Grafana",
          "Observability",
          "Linux",
          "Java",
          "Spring Boot",
        ],
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.fullName,
          credentialCategory: c.category,
          recognizedBy: { "@type": "Organization", name: c.issuerName },
        })),
        sameAs: [social.github, social.linkedin],
      },
    ],
  };
}

/** The home page is a profile page about the person. */
export function profilePageLd(locale: Locale, title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${pageUrl(locale, "/")}#page`,
    url: pageUrl(locale, "/"),
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

type CaseLd = {
  locale: Locale;
  slug: string;
  name: string;
  headline: string;
  description: string;
  homeLabel: string;
};

/** A case study: an article by the person, plus its breadcrumb. */
export function caseStudyLd({ locale, slug, name, headline, description, homeLabel }: CaseLd) {
  const url = pageUrl(locale, `/work/${slug}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline,
        description,
        inLanguage: locale,
        image: `${url}opengraph-image`,
        about: name,
        author: { "@id": personId },
        publisher: { "@id": personId },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeLabel, item: pageUrl(locale, "/") },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
