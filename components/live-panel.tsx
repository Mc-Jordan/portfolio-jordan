"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { liveEndpoints } from "@/content/site";
import { timeAgo, useLiveJson, type LiveStatus } from "@/lib/live";

export function LivePanel() {
  const t = useTranslations("live");
  const locale = useLocale();
  const live = useLiveJson<LiveStatus>(liveEndpoints.status);
  const data = live.state === "ready" ? live.data : null;
  const empty = live.state === "loading" ? t("pending") : t("na");

  const pctFmt = new Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const rows = [
    { label: t("uptime"), value: data?.uptime30d != null ? pctFmt.format(data.uptime30d) : empty },
    { label: t("p95"), value: data?.p95Ms != null ? `${Math.round(data.p95Ms)} ms` : empty },
    { label: t("lastDeploy"), value: data?.lastDeploy ? timeAgo(data.lastDeploy.at, locale) : empty },
  ];
  const dot = data ? (data.up ? "bg-ok" : "bg-fail") : "bg-rule";

  return (
    <div className="flex flex-col self-start border border-ink bg-sheet">
      <div className="flex items-center gap-2 border-b border-ink px-[18px] py-3.5 font-mono text-[13px]">
        <span aria-hidden className={`size-[7px] ${dot}`} />
        {t("title")}
        {data ? <span className="ml-auto text-ink-3">{t("updated", { ago: timeAgo(data.updatedAt, locale) })}</span> : null}
      </div>
      <dl className="m-0" aria-live="polite">
        {rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-3 border-b border-rule px-[18px] py-4">
            <dt className="text-[15px] text-ink-2">{r.label}</dt>
            <dd className="m-0 font-mono text-xl">{r.value}</dd>
          </div>
        ))}
      </dl>
      <Link href="/status" className="link px-[18px] py-4 font-medium">
        {t("full")} →
      </Link>
    </div>
  );
}
