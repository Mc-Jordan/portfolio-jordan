import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Archivo, Space_Grotesk } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { avatar, siteUrl, social } from "@/content/profile";
import "../globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    applicationName: "Jordan Nandjo",
    authors: [{ name: "Jordan Nandjo", url: social.github }],
    creator: "Jordan Nandjo",
    keywords: [
      "Jordan Nandjo",
      "Fullstack Java Developer",
      "DevOps Engineer",
      "Spring Boot",
      "Angular",
      "Next.js",
      "Docker",
      "Kubernetes",
      "Terraform",
      "CI/CD",
      "PostgreSQL",
      "Yaoundé",
      "Cameroon",
      "Remote developer",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fr: "/fr",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${locale}`,
      siteName: "Jordan Nandjo",
      title: t("title"),
      description: t("description"),
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Required for the route to stay statically rendered.
  setRequestLocale(locale as Locale);

  const t = await getTranslations({ locale, namespace: "meta" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jordan Nandjo",
    url: `${siteUrl}/${locale}`,
    jobTitle: "Fullstack Java Developer & DevOps Engineer",
    email: `mailto:${social.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yaoundé",
      addressCountry: "CM",
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Angular",
      "Next.js",
      "TypeScript",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Azure DevOps",
      "PostgreSQL",
    ],
    sameAs: [social.github, social.linkedin],
    // Only advertise a portrait once one actually exists.
    ...(avatar ? { image: `${siteUrl}${avatar.src}` } : {}),
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jordan Nandjo",
    url: siteUrl,
    description: t("description"),
    inLanguage: locale,
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* Runs before the body paints, so reveal targets are hidden from the
            first frame instead of flashing in and back out. Everything stays
            visible if this never executes. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')}catch(e){}",
          }}
        />
        <noscript>
          <style>{`.js-reveal .reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body
        className={`${archivo.variable} ${spaceGrotesk.variable} min-h-dvh`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:text-accent-fg"
            >
              {nav("skipToContent")}
            </a>
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
            <RevealObserver />
          </NextIntlClientProvider>
        </ThemeProvider>

        <script
          type="application/ld+json"
          // Static, author-controlled JSON. No user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </body>
    </html>
  );
}
