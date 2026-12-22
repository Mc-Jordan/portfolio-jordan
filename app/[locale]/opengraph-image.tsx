import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

// Built outside the next-intl request scope: read the message files directly.
const messages = { en, fr } as const;

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jordan Nandjo, DevOps & Platform Engineer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const bars = [
  [0, 100, "#F04E12"],
  [0, 5, "#2E3135"],
  [5, 22, "#2E3135"],
  [22, 34, "#2E3135"],
  [34, 58, "#2E3135"],
  [58, 70, "#2E3135"],
  [70, 82, "#2E3135"],
  [82, 94, "#2E3135"],
  [94, 100, "#1F8A4C"],
] as const;

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = messages[locale as keyof typeof messages] ?? en;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#EDEDE9",
          color: "#111213",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, borderBottom: "2px solid #111213", paddingBottom: 18 }}>
          <span style={{ fontWeight: 700, letterSpacing: 2 }}>JORDAN NANDJO</span>
          <span style={{ color: "#4F535A" }}>DevOps & Platform Engineer</span>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, maxWidth: 1000 }}>
          {m.hero.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {bars.map(([from, to, color], i) => (
            <div key={i} style={{ display: "flex", height: 10, position: "relative" }}>
              <div style={{ position: "absolute", left: `${from}%`, width: `${to - from}%`, height: 10, background: color }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#4F535A" }}>
          <span>mcjordan.cloud</span>
          <span>KCNA · CI/CD · Kubernetes · Observability</span>
        </div>
      </div>
    ),
    size,
  );
}
