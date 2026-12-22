"use client";

import { useTranslations } from "next-intl";
import { liveEndpoints } from "@/content/site";
import { useLiveJson, type LiveStatus } from "@/lib/live";

export function StatusDot() {
  const t = useTranslations("header");
  const live = useLiveJson<LiveStatus>(liveEndpoints.status);

  const up = live.state === "ready" ? live.data.up : null;
  const color = up === null ? "bg-rule" : up ? "bg-ok" : "bg-fail";
  const label =
    live.state === "loading" ? "" : up === null ? t("statusUnknown") : up ? t("statusUp") : t("statusDown");

  return (
    <span className="flex min-w-[9.5rem] items-center gap-2" aria-live="polite">
      <span aria-hidden className={`size-[7px] ${color}`} />
      {label}
    </span>
  );
}
