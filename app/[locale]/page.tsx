import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cases, saraHome, saraSecurity } from "@/content/cases";
import { certifications, repoUrl, social } from "@/content/site";
import { DeployTrace } from "@/components/deploy-trace";
import { LivePanel } from "@/components/live-panel";
import { RangeChart } from "@/components/range-chart";
import { Timeline } from "@/components/timeline";
import { CaseRow } from "@/components/case-row";
import { Row, SectionHead } from "@/components/section-head";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, profilePageLd } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale: locale as Locale,
    path: "/",
    title: t("title"),
    description: t("description"),
    type: "profile",
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);

  const [hero, c, site, journey, contact] = await Promise.all([
    getTranslations({ locale, namespace: "hero" }),
    getTranslations({ locale, namespace: "cases" }),
    getTranslations({ locale, namespace: "site" }),
    getTranslations({ locale, namespace: "journey" }),
    getTranslations({ locale, namespace: "contact" }),
  ]);
  const nav = await getTranslations({ locale, namespace: "nav" });
  const meta = await getTranslations({ locale, namespace: "meta" });

  const [sara, ...others] = cases;
  const saraCopy = sara.copy[locale];
  const saraCols = saraHome[locale];
  const monthFmt = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" });
  const longMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });

  const facts = [
    [hero("now"), hero("nowValue")],
    [hero("before"), hero("beforeValue")],
    [hero("cert"), hero("certValue")],
    [hero("based"), hero("basedValue")],
  ];

  const spec = [
    ["source", "sourceValue"],
    ["ci", "ciValue"],
    ["registry", "registryValue"],
    ["host", "hostValue"],
    ["edge", "edgeValue"],
    ["observability", "observabilityValue"],
    ["trackers", "trackersValue"],
  ] as const;

  return (
    <div className="container-page">
      <JsonLd data={profilePageLd(locale, meta("title"), meta("description"))} />
      {/* Hero */}
      <section className="flex flex-col gap-14 pb-14 pt-16 md:pt-24">
        <div className="flex flex-col gap-7">
          <h1 className="m-0 max-w-[1180px] text-[clamp(44px,6.2vw,88px)] font-semibold leading-[0.98] tracking-[-0.035em] [font-stretch:114%]">
            {hero("title")}
          </h1>
          <p className="m-0 max-w-[34ch] text-[clamp(22px,2vw,28px)] leading-[1.3] text-ink-2">{hero("lede")}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-6 gap-y-5 border-t border-ink">
          {facts.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 pt-3.5">
              <span className="label">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-9 gap-y-4 text-lg font-medium">
          <a href="#cases" className="link">
            {hero("ctaCases")} ↓
          </a>
          <a href={`mailto:${social.email}`} className="link">
            {social.email} →
          </a>
        </div>
      </section>

      <DeployTrace />

      {/* Case studies */}
      <section id="cases" className="scroll-mt-6 pt-32">
        <SectionHead index="01" title={c("title")} aside={c("aside")} />

        <article className="border-b border-ink pb-12 pt-10">
          <Row
            meta={
              <span className="flex flex-col gap-1">
                <span className="text-ink">SARA</span>
                <span>{saraCopy.org}</span>
                <span>{sara.years}</span>
                <span>{saraCopy.role}</span>
              </span>
            }
          >
            <div className="flex flex-col gap-8">
              <h3 className="m-0 max-w-[24ch] text-[clamp(30px,2.8vw,40px)] font-semibold leading-[1.05] tracking-[-0.025em] [font-stretch:108%]">
                {saraCopy.title}
              </h3>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-10 gap-y-6">
                {(
                  [
                    [c("problem"), saraCols.problem],
                    [c("decision"), saraCols.decision],
                    [c("dropped"), saraCols.dropped],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1.5">
                    <span className="label">{k}</span>
                    <span>{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-[18px] border border-rule bg-sheet px-5 pb-6 pt-[22px] md:px-7">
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
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-4 border-t border-rule-soft pt-4">
                  {(
                    [
                      ["−40 %", c("metricSecurity")],
                      ["−48 %", c("metricDep")],
                      ["34 % → 0", c("metricFail")],
                    ] as const
                  ).map(([v, k]) => (
                    <div key={k} className="flex flex-col gap-0.5">
                      <span className="text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] [font-stretch:110%]">
                        {v}
                      </span>
                      <span className="text-[15px] text-ink-2">{k}</span>
                    </div>
                  ))}
                </div>
                <span className="font-mono text-xs text-ink-3">{saraCols.source}</span>
              </div>
              <Link href="/work/sara" className="link self-start font-medium">
                {c("readSara")} →
              </Link>
            </div>
          </Row>
        </article>

        {others.map((study, i) => (
          <CaseRow key={study.id} study={study} locale={locale} last={i === others.length - 1} />
        ))}
      </section>

      {/* This site */}
      <section id="site" className="scroll-mt-6 pt-32">
        <SectionHead index="02" title={site("title")} aside={site("aside")} />
        <div className="flex flex-wrap gap-x-6 gap-y-10 pt-7">
          <span className="hidden w-[120px] shrink-0 md:block" />
          <dl className="m-0 flex min-w-0 flex-[1_1_520px] flex-col">
            {spec.map(([k, v], i) => (
              <div
                key={k}
                className={`flex flex-wrap gap-x-6 gap-y-1 py-3.5 ${i < spec.length - 1 ? "border-b border-rule" : ""}`}
              >
                <dt className="w-[150px] shrink-0 font-mono text-[13px] text-ink-3">{site(k)}</dt>
                <dd className="m-0 flex-[1_1_280px]">{site(v)}</dd>
              </div>
            ))}
            <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-rule py-3.5">
              <dt className="w-[150px] shrink-0 font-mono text-[13px] text-ink-3">{site("code")}</dt>
              <dd className="m-0 flex-[1_1_280px]">
                <a href={repoUrl} className="link">
                  {site("codeValue")}
                </a>
              </dd>
            </div>
          </dl>
          <div className="flex flex-[1_1_300px]">
            <div className="w-full">
              <LivePanel />
            </div>
          </div>
        </div>
      </section>

      {/* Background */}
      <section id="journey" className="scroll-mt-6 pt-32">
        <SectionHead index="03" title={journey("title")} aside={journey("aside")} />
        <Row meta={<span className="text-ink-3">{journey("timeline")}</span>} className="pt-8">
          <Timeline
            labels={{
              work: journey("work"),
              school: journey("school"),
              since: (date) => journey("since", { date }),
              entry: (id) => ({
                org: journey(`entries.${id}.org` as never),
                role: journey(`entries.${id}.role` as never),
              }),
              formatMonth: (ym) => monthFmt.format(new Date(`${ym}-01T12:00:00Z`)),
            }}
          />
        </Row>
        <Row meta={<span className="text-ink-3">{journey("certs")}</span>} className="pt-10">
          <div className="flex flex-col gap-2">
            {certifications.map((cert) => (
              <span key={cert.id}>
                <b className="font-semibold">{cert.name}</b> {journey(`certNames.${cert.id}`)} · {cert.issuer} ·{" "}
                {longMonth.format(new Date(`${cert.date}-01T12:00:00Z`))}
              </span>
            ))}
            <span className="font-mono text-[13px] text-signal-text">{journey("next")}</span>
          </div>
        </Row>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-6 pb-28 pt-36">
        <div className="flex flex-wrap gap-6">
          <span className="w-[120px] shrink-0 pt-2.5 font-mono text-[13px] text-signal-text">04</span>
          <div className="flex min-w-0 flex-[1_1_640px] flex-col gap-8">
            <h2 className="sr-only">{nav("contact")}</h2>
            <p className="m-0 max-w-[44ch] text-[22px] text-ink-2">{contact("lede")}</p>
            <a
              href={`mailto:${social.email}`}
              className="link text-[clamp(28px,5vw,72px)] font-semibold leading-[1.05] tracking-[-0.035em] decoration-[3px] underline-offset-[12px] [font-stretch:110%] [overflow-wrap:anywhere]"
            >
              {social.email}
            </a>
            <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
              <a href={social.github} className="link">
                github.com/Mc-Jordan
              </a>
              <a href={social.linkedin} className="link">
                linkedin.com/in/jordan-nandjo
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
