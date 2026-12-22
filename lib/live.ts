"use client";

import { useEffect, useState } from "react";

/**
 * Shapes of the JSON files the server publishes under /live/.
 * `trace.json` is written by the last CI job after a deploy;
 * `status.json` is refreshed every minute from Prometheus.
 */

export type SpanStatus = "success" | "failure" | "skipped";

export type TraceSpan = {
  name: string;
  /** 0 for the whole run, 1 for a step inside it. */
  depth: 0 | 1;
  /** Seconds from `startedAt`. */
  start: number;
  end: number;
  status: SpanStatus;
  /** Post-deploy verification (healthcheck): drawn in green when it passes. */
  check?: boolean;
};

export type DeployTrace = {
  sha: string;
  runUrl?: string;
  startedAt: string;
  finishedAt: string;
  status: "success" | "failure";
  spans: TraceSpan[];
};

export type StatusCheck = {
  name: string;
  up: boolean;
  latencyMs: number | null;
};

export type LiveStatus = {
  updatedAt: string;
  up: boolean;
  /** Share of successful probes over 30 days, 0 to 1. */
  uptime30d: number | null;
  p95Ms: number | null;
  lastDeploy: { sha: string; at: string; url?: string } | null;
  checks?: StatusCheck[];
};

export type LiveState<T> =
  | { state: "loading" }
  | { state: "missing" }
  | { state: "ready"; data: T };

/**
 * Fetches a /live/ file once on mount. A 404 or a network error both end in
 * "missing": the page then says the data is not available instead of
 * inventing it.
 */
export function useLiveJson<T>(url: string): LiveState<T> {
  const [result, setResult] = useState<LiveState<T>>({ state: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<T>) : Promise.reject()))
      .then((data) => setResult({ state: "ready", data }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ state: "missing" });
      });
    return () => controller.abort();
  }, [url]);

  return result;
}

const units: [Intl.RelativeTimeFormatUnit, number][] = [
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];

export function timeAgo(iso: string, locale: string, now = Date.now()) {
  const seconds = Math.round((new Date(iso).getTime() - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return rtf.format(seconds, "second");
}

export function formatDuration(totalSeconds: number) {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
