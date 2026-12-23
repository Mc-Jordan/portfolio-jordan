import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteUrl, siteVerification } from "@/content/site";
import { JsonLd } from "@/components/json-ld";
import { siteGraph, siteName } from "@/lib/seo";
import "../globals.css";

// Variable on weight and width: titles use font-stretch, body text does not.
// The fallback cannot imitate the 114% width, so text rewraps when Archivo
// arrives: keep the header rows fixed (site-header.tsx) so nothing shifts.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

// Only what client components read; the rest of the copy is rendered on the
// server and never shipped as JSON.
const clientNamespaces = ["header", "locale", "theme", "trace", "live", "status"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#EDEDE9",
  colorScheme: "light dark",
};

/** Site-wide defaults. Each page sets its own title, description, canonical and Open Graph. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const verification = {
    ...(siteVerification.google ? { google: siteVerification.google } : {}),
    ...(siteVerification.bing ? { other: { "msvalidate.01": siteVerification.bing } } : {}),
  };

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    applicationName: siteName,
    authors: [{ name: "Jordan Nandjo", url: `${siteUrl}/${locale}/` }],
    creator: "Jordan Nandjo",
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    formatDetection: { telephone: false, address: false, email: false },
    ...(Object.keys(verification).length ? { verification } : {}),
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
  setRequestLocale(locale as Locale);

  const nav = await getTranslations({ locale, namespace: "nav" });
  const messages = await getMessages({ locale });
  const clientMessages = Object.fromEntries(clientNamespaces.map((ns) => [ns, messages[ns]]));

  const meta = await getTranslations({ locale, namespace: "meta" });

  return (
    <html lang={locale} suppressHydrationWarning className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <NextIntlClientProvider messages={clientMessages}>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-paper"
            >
              {nav("skip")}
            </a>
            <SiteHeader locale={locale} />
            <main id="main">{children}</main>
            <SiteFooter locale={locale} />
          </NextIntlClientProvider>
        </ThemeProvider>
        <JsonLd data={siteGraph(locale as Locale, meta("description"))} />
      </body>
    </html>
  );
}
