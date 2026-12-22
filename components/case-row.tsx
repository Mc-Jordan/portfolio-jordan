import { Link } from "@/i18n/navigation";
import type { CaseStudy } from "@/content/cases";
import type { Locale } from "@/i18n/routing";

export function CaseRow({ study, locale, last }: { study: CaseStudy; locale: Locale; last?: boolean }) {
  const copy = study.copy[locale];
  return (
    <Link
      href={`/work/${study.id}`}
      className={`flex flex-wrap items-baseline gap-x-6 gap-y-4 py-8 transition-colors hover:bg-hover ${last ? "border-b border-ink" : "border-b border-rule"}`}
    >
      <span className="flex w-[120px] shrink-0 flex-col gap-1 font-mono text-xs text-ink-2">
        <span className="text-ink">{caseName(study, locale)}</span>
        <span>{copy.org}</span>
        <span>{study.years}</span>
        {study.id !== "freelance" ? <span>{copy.role}</span> : null}
      </span>
      <span className="flex min-w-0 flex-[1_1_560px] flex-col gap-2.5">
        <span className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] [font-stretch:108%]">
          {copy.title}
        </span>
        <span className="text-ink-2">{copy.summary}</span>
        <span className="font-mono text-xs text-ink-3">{study.stack.join(" / ")}</span>
      </span>
      <span className="flex flex-[0_0_200px] flex-col items-end gap-0.5">
        <span className="text-[52px] font-semibold leading-none tracking-[-0.03em] [font-stretch:110%]">{study.figure}</span>
        <span className="font-mono text-xs text-ink-2">{copy.figureLabel}</span>
      </span>
    </Link>
  );
}

export function caseName(study: CaseStudy, locale: Locale) {
  if (study.id === "freelance") return study.copy[locale].role;
  return study.id === "schoolcam" ? "SchoolCam" : study.id.toUpperCase();
}
