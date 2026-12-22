#!/usr/bin/env node
// Turns the jobs of a GitHub Actions run into the trace shown on the site.
// Usage: node scripts/trace.mjs jobs.json <sha> <run-url> > trace.json
// jobs.json is the output of
//   gh api repos/{owner}/{repo}/actions/runs/{id}/attempts/{n}/jobs
// Only steps named like the site's skeleton rows are kept, in that order.
import { readFileSync } from "node:fs";

const STEPS = [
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

const [file, sha, runUrl] = process.argv.slice(2);
if (!file || !sha) {
  console.error("usage: trace.mjs jobs.json <sha> [run-url]");
  process.exit(2);
}

// A row can cover several workflow steps: "image · ghcr (build)",
// "image · ghcr (scan)" and "image · ghcr (push)" all count as "image · ghcr".
const label = (name) => STEPS.find((s) => name === s || name.startsWith(`${s} (`));

const { jobs } = JSON.parse(readFileSync(file, "utf8"));
const steps = jobs
  .filter((job) => job.name !== "trace")
  .flatMap((job) => job.steps ?? [])
  .filter((step) => label(step.name) && step.started_at);

const t = (iso) => new Date(iso).getTime() / 1000;
const start = Math.min(...steps.map((s) => t(s.started_at)));
const status = (step) =>
  step.conclusion === "failure" || step.conclusion === "cancelled"
    ? "failure"
    : step.conclusion === "skipped"
      ? "skipped"
      : "success";

const rank = { success: 0, skipped: 1, failure: 2 };
const spans = STEPS.map((name) => {
  const group = steps.filter((s) => label(s.name) === name);
  if (group.length === 0) return null;
  const worst = group.map(status).reduce((a, b) => (rank[b] > rank[a] ? b : a));
  return {
    name,
    depth: 1,
    start: Math.round(Math.min(...group.map((s) => t(s.started_at))) - start),
    end: Math.round(Math.max(...group.map((s) => t(s.completed_at ?? s.started_at))) - start),
    status: worst,
    ...(name === "healthcheck" ? { check: true } : {}),
  };
}).filter(Boolean);

const end = Math.max(...spans.map((s) => s.end), 0);
const failed = spans.some((s) => s.status === "failure");
const trace = {
  sha,
  ...(runUrl ? { runUrl } : {}),
  startedAt: new Date(start * 1000).toISOString(),
  finishedAt: new Date((start + end) * 1000).toISOString(),
  status: failed ? "failure" : "success",
  spans: [{ name: "deploy", depth: 0, start: 0, end, status: failed ? "failure" : "success" }, ...spans],
};

process.stdout.write(JSON.stringify(trace, null, 2) + "\n");
