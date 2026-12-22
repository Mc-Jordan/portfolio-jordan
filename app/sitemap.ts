import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/content/site";
import { cases } from "@/content/cases";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/status/", ...cases.map((c) => `/work/${c.id}/`)];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((alt) => [alt, `${siteUrl}/${alt}${path}`])),
      },
    })),
  );
}
