"use client";

import { useLocale, useTranslations } from "next-intl";
import { liveEndpoints } from "@/content/site";
import { timeAgo, useLiveJson, type LiveStatus } from "@/lib/live";

export function StatusBoard() {
  const t = useTranslations("status");
  const l = useTranslations("live");
  const locale = useLocale();
  const live = useLiveJson<LiveStatus>(liveEndpoints.status);
  const data = live.state === "ready" ? live.data : null;
  const empty = live.state === "loading" ? l("pending") : l("na");
  const pctFmt = new Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const state = data ? (data.up ? t("up") : t("down")) : live.state === "loading" ? l("pending") : t("unknown");
  const dot = data ? (data.up ? "bg-ok" : "bg-fail") : "bg-rule";

  const cells = [
    { label: l("uptime"), value: data?.uptime30d != null ? pctFmt.format(data.uptime30d) : empty },
    { label: l("p95"), value: data?.p95Ms != null ? `${Math.round(data.p95Ms)} ms` : empty },
    {
      label: t("deploy"),
      value: data?.lastDeploy ? timeAgo(data.lastDeploy.at, locale) : empty,
      sub: data?.lastDeploy?.sha.slice(0, 7),
    },
  ];

  return (
    <div className="flex flex-col gap-6" aria-live="polite">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border border-ink bg-sheet px-5 py-5 md:px-7">
        <span aria-hidden className={`size-3 ${dot}`} />
        <span className="text-[clamp(26px,2.6vw,36px)] font-semibold leading-none tracking-[-0.02em] [font-stretch:110%]">
          {state}
        </span>
        {data ? (
          <span className="ml-auto font-mono text-[13px] text-ink-3">{l("updated", { ago: timeAgo(data.updatedAt, locale) })}</span>
        ) : null}
        {live.state === "missing" ? <span className="w-full text-sm text-ink-2">{t("missing")}</span> : null}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] border-l border-t border-ink">
        {cells.map((cell) => (
          <div key={cell.label} className="flex flex-col gap-2 border-b border-r border-ink px-5 py-5">
            <span className="label">{cell.label}</span>
            <span className="font-mono text-[28px] leading-none">{cell.value}</span>
            {cell.sub ? <span className="font-mono text-xs text-ink-3">{cell.sub}</span> : null}
          </div>
        ))}
      </div>
      {data?.checks?.length ? (
        <div className="flex flex-col">
          <span className="label pb-2">{t("checks")}</span>
          {data.checks.map((check) => (
            <div key={check.name} className="flex items-center gap-3 border-b border-rule py-3 font-mono text-[13px]">
              <span aria-hidden className={`size-[7px] ${check.up ? "bg-ok" : "bg-fail"}`} />
              <span className="flex-1">{check.name}</span>
              <span className="text-ink-3">{check.latencyMs != null ? t("latency", { ms: Math.round(check.latencyMs) }) : l("na")}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
