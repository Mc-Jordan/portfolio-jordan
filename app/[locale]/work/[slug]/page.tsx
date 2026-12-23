import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cases, getCase, saraSecurity } from "@/content/cases";
import { caseName } from "@/components/case-row";
import { RangeChart } from "@/components/range-chart";
import { Row } from "@/components/section-head";
import { JsonLd } from "@/components/json-ld";
import { caseStudyLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => cases.map((c) => ({ locale, slug: c.id })));
}

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCase(slug);
  if (!study) return {};
  const copy = study.copy[locale as Locale];
  return pageMetadata({
    locale: locale as Locale,
    path: `/work/${slug}/`,
    // The project name first: it is what people search for.
    title: `${caseName(study, locale as Locale)} · ${copy.title}`,
    description: copy.summary,
    type: "article",
  });
}

export default async function CasePage({ params }: Params) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const study = getCase(slug);
  if (!study) notFound();

  const t = await getTranslations({ locale, namespace: "case" });
  const c = await getTranslations({ locale, namespace: "cases" });
  const copy = study.copy[locale];
  const index = cases.findIndex((x) => x.id === study.id);
  const next = cases[(index + 1) % cases.length];

  return (
    <article className="container-page pb-28">
      <JsonLd
        data={caseStudyLd({
          locale,
          slug: study.id,
          name: caseName(study, locale),
          headline: copy.title,
          description: copy.summary,
          homeLabel: "Jordan Nandjo",
        })}
      />
      <div className="border-b border-ink py-4 font-mono text-[13px]">
        <Link href="/#cases" className="link text-ink-2">
          ← {t("all")}
        </Link>
      </div>

      <header className="flex flex-col gap-10 pb-12 pt-14 md:pt-20">
        <Row
          meta={
            <span className="flex flex-col gap-1">
              <span className="text-ink">{caseName(study, locale)}</span>
              <span>{copy.org}</span>
              <span>{study.years}</span>
              <span>{copy.role}</span>
            </span>
          }
        >
          <div className="flex flex-col gap-7">
            <h1 className="m-0 max-w-[22ch] text-[clamp(38px,4.6vw,68px)] font-semibold leading-[1] tracking-[-0.035em] [font-stretch:112%]">
              {copy.title}
            </h1>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-[clamp(44px,4vw,60px)] font-semibold leading-none tracking-[-0.03em] [font-stretch:110%]">
                {study.figure}
              </span>
              <span className="font-mono text-[13px] text-ink-2">{copy.figureLabel}</span>
            </div>
            <div className="prose-case text-[clamp(19px,1.6vw,22px)] leading-[1.45] text-ink-2">
              {copy.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Row>
      </header>

      {study.id === "sara" ? (
        <div className="border-t border-ink pt-10">
          <Row>
            <div className="border border-rule bg-sheet px-5 pb-6 pt-[22px] md:px-7">
              <RangeChart
                title={c("chartTitle")}
                legend={c("chartLegend")}
                unit={c("seconds")}
                locale={locale}
                medianLabel={locale === "fr" ? "médiane" : "median"}
                axisMax={saraSecurity.axisMax}
                ticks={[0, 400, 800, 1200]}
                rows={[
                  { label: c("before"), range: saraSecurity.before },
                  { label: c("after"), range: saraSecurity.after, highlight: true },
                ]}
              />
            </div>
          </Row>
        </div>
      ) : null}

      <div className="flex flex-col">
        {copy.sections.map((section, i) => (
          <section key={section.heading} className="border-b border-rule py-10 last:border-b-0">
            <Row meta={<span className="text-signal-text">{String(i + 1).padStart(2, "0")}</span>}>
              <div className="flex flex-col gap-4">
                <h2 className="m-0 text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] [font-stretch:108%]">
                  {section.heading}
                </h2>
                <div className="prose-case">
                  {section.body?.map((p) => <p key={p}>{p}</p>)}
                  {section.list ? (
                    <ul className="m-0 list-none p-0">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </Row>
          </section>
        ))}
      </div>

      {study.results ? (
        <section className="border-t border-ink py-10">
          <Row meta={<span className="text-ink-3">{t("results")}</span>}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-ink font-mono text-xs text-ink-3">
                    <th className="py-2.5 pr-4 font-normal">{t("metric")}</th>
                    <th className="py-2.5 pr-4 text-right font-normal">{t("before")}</th>
                    <th className="py-2.5 pr-4 text-right font-normal">{t("after")}</th>
                    <th className="py-2.5 text-right font-normal">{t("delta")}</th>
                  </tr>
                </thead>
                <tbody>
                  {study.results.rows.map((row, i) => {
                    const delta = study.results!.delta[i];
                    return (
                      <tr key={row.en} className="border-b border-rule">
                        <td className="py-3 pr-4">{row[locale]}</td>
                        <td className="py-3 pr-4 text-right font-mono">{study.results!.before[i]}</td>
                        <td className="py-3 pr-4 text-right font-mono">{study.results!.after[i]}</td>
                        <td className="py-3 text-right font-mono">{typeof delta === "string" ? delta : delta[locale]}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Row>
        </section>
      ) : null}

      <section className="border-t border-ink py-10">
        <Row meta={<span className="text-ink-3">{t("stack")}</span>}>
          <p className="m-0 font-mono text-sm">{study.stack.join(" / ")}</p>
        </Row>
        {study.link ? (
          <Row meta={<span className="text-ink-3">{t("link")}</span>} className="pt-6">
            <a href={study.link.href} className="link">
              {study.link.label}
            </a>
          </Row>
        ) : null}
        {copy.source ? (
          <Row meta={<span className="text-ink-3">{t("sources")}</span>} className="pt-6">
            <p className="m-0 max-w-[80ch] text-sm text-ink-2">{copy.source}</p>
          </Row>
        ) : null}
      </section>

      <Link
        href={`/work/${next.id}`}
        className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-ink py-8 transition-colors hover:bg-hover"
      >
        <span className="w-[120px] shrink-0 font-mono text-xs text-ink-3">{t("next")}</span>
        <span className="min-w-0 flex-[1_1_480px] text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em] [font-stretch:108%]">
          {next.copy[locale].title} →
        </span>
      </Link>
    </article>
  );
}
