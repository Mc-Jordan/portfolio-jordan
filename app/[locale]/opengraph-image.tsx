import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

// This is compiled as a route handler, outside the next-intl request scope, so
// `getTranslations` has no config to resolve. The message files are plain JSON
// and statically importable — read them directly instead.
const messages = { en, fr } as const;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jordan Nandjo — Fullstack Java Developer & DevOps Engineer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const hero = (messages[locale as keyof typeof messages] ?? en).hero;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090B",
          backgroundImage:
            "radial-gradient(900px 500px at 10% -10%, rgba(124,92,255,0.35), transparent 60%), radial-gradient(700px 420px at 95% 15%, rgba(56,189,248,0.20), transparent 60%)",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#A594FF",
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          {locale === "fr" ? "Portfolio" : "Portfolio"}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            marginTop: 20,
            letterSpacing: -3,
          }}
        >
          Jordan Nandjo
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            marginTop: 12,
            color: "#A594FF",
          }}
        >
          {hero.role}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            marginTop: 40,
            color: "#A1A1AA",
          }}
        >
          {hero.eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            height: 4,
            width: 180,
            background: "#6D3FEF",
          }}
        />
      </div>
    ),
    size,
  );
}
