import { ImageResponse } from "next/og";
import { routing, type Locale } from "@/i18n/routing";
import { cases, getCase } from "@/content/cases";
import { caseName } from "@/components/case-row";

// One card per case study, so a shared link shows the project and its number.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jordan Nandjo, case study";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cases.map((c) => ({ locale, slug: c.id })));
}

export default async function CaseImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = (routing.locales.includes(raw as Locale) ? raw : routing.defaultLocale) as Locale;
  const study = getCase(slug) ?? cases[0];
  const copy = study.copy[locale];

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
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            borderBottom: "2px solid #111213",
            paddingBottom: 18,
          }}
        >
          <span style={{ fontWeight: 700, letterSpacing: 2 }}>JORDAN NANDJO</span>
          <span style={{ color: "#4F535A" }}>{caseName(study, locale)}</span>
        </div>
        <div style={{ display: "flex", fontSize: 62, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1040 }}>
          {copy.title}
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
          <span style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, color: "#111213" }}>{study.figure}</span>
          <span style={{ fontSize: 28, color: "#B53A0C" }}>{copy.figureLabel}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#4F535A" }}>
          <span>mcjordan.cloud</span>
          <span>{copy.org}</span>
        </div>
      </div>
    ),
    size,
  );
}
