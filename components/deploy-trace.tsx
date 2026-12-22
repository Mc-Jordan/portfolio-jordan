"use client";

import { useLocale, useTranslations } from "next-intl";
import { liveEndpoints } from "@/content/site";
import { formatDuration, timeAgo, useLiveJson, type DeployTrace as Trace, type TraceSpan } from "@/lib/live";

/** Step names of this site's pipeline, shown as empty rows until data loads. */
const skeleton = [
  "deploy",
  "checkout",
  "install",
  "lint · types",
  "build",
  "lighthouse",
  "trivy · gitleaks",
  "image · ghcr",
  "cosign sign",
  "rollout vps",
  "healthcheck",
];

function barColor(span: TraceSpan) {
  if (span.status === "failure") return "bg-fail";
  if (span.status === "skipped") return "bg-rule";
  if (span.depth === 0) return "bg-signal";
  return span.check ? "bg-ok" : "bg-bar";
}

export function DeployTrace() {
  const t = useTranslations("trace");
  const locale = useLocale();
  const live = useLiveJson<Trace>(liveEndpoints.trace);
  const trace = live.state === "ready" ? live.data : null;
  const total = trace ? Math.max(...trace.spans.map((s) => s.end), 1) : 1;

  return (
    <section
      aria-label={t("label")}
      className="flex flex-col gap-4 border border-ink bg-sheet px-5 pb-6 pt-5 md:px-7"
    >
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1.5 font-mono text-[13px]">
        <span>
          <b className="font-medium">{t("title")}</b>{" "}
          <span className="text-ink-3">
            · {t("subtitle")}
            {trace ? <> · {t("commit", { sha: trace.sha.slice(0, 7) })}</> : null}
          </span>
        </span>
        <span className="text-ink-3" aria-live="polite">
          {live.state === "loading" && t("loading")}
          {live.state === "missing" && t("missing")}
          {trace && (
            <>
              {trace.status === "failure" ? <span className="text-fail">{t("failed")} · </span> : null}
              {t("total", { duration: formatDuration(total) })} · {timeAgo(trace.finishedAt, locale)}
            </>
          )}
        </span>
      </div>

      <div className="flex flex-col font-mono text-[13px]">
        {(trace ? trace.spans : skeleton.map((name, i) => ({ name, depth: i === 0 ? 0 : 1 }) as Partial<TraceSpan>)).map(
          (span, i, all) => (
            <div
              key={`${span.name}-${i}`}
              className={`flex h-[30px] items-center gap-4 ${i < all.length - 1 ? "border-b border-rule-soft" : ""}`}
            >
              <span
                className={`w-[110px] shrink-0 truncate md:w-[160px] ${span.depth === 1 ? "pl-4 text-ink-2" : ""}`}
              >
                {span.name}
              </span>
              <div className="relative h-[30px] flex-1">
                {trace && span.start !== undefined && span.end !== undefined ? (
                  <div
                    className={`fill-in absolute top-[9px] h-3 ${barColor(span as TraceSpan)}`}
                    style={{
                      left: `${(span.start / total) * 100}%`,
                      width: `max(3px, ${((span.end - span.start) / total) * 100}%)`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                    title={`${span.name} · ${formatDuration(span.end - span.start)}`}
                  />
                ) : null}
              </div>
            </div>
          ),
        )}
      </div>

      <p className="max-w-[72ch] text-sm text-ink-2">
        {live.state === "missing" ? t("missingNote") : t("note")}{" "}
        {trace?.runUrl ? (
          <a href={trace.runUrl} className="link">
            {t("run")}
          </a>
        ) : null}
      </p>
    </section>
  );
}
