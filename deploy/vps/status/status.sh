#!/bin/sh
# Writes /live/status.json every minute from Prometheus and the last deploy
# trace. The site reads it client-side. If Prometheus has no answer, the old
# file stays in place and its updatedAt tells the reader how stale it is.
set -u

PROM=${PROM_URL:-http://prometheus:9090}
OUT=/live/status.json
TRACE=/live/trace.json

q() {
  curl -fsS --max-time 10 --get "$PROM/api/v1/query" --data-urlencode "query=$1"
}

while true; do
  success=$(q 'probe_success{job="site"}') || success=""
  duration=$(q 'probe_duration_seconds{job="site"}') || duration=""
  uptime=$(q 'avg(avg_over_time(probe_success{job="site"}[30d]))') || uptime=""
  p95=$(q 'max(quantile_over_time(0.95, probe_duration_seconds{job="site"}[1h])) * 1000') || p95=""

  if [ -n "$success" ] && [ -n "$duration" ]; then
    last=$(jq -c '{sha, at: .finishedAt, url: .runUrl}' "$TRACE" 2>/dev/null || echo null)
    jq -n \
      --argjson s "$success" --argjson d "$duration" \
      --argjson u "${uptime:-null}" --argjson p "${p95:-null}" \
      --argjson last "$last" \
      '
      def num($r): ($r.data.result[0].value[1] // null) | if . == null then null else tonumber end;
      ($s.data.result | map({
        name: .metric.instance,
        up: (.value[1] == "1"),
        latencyMs: (.metric.instance as $i
          | [$d.data.result[] | select(.metric.instance == $i) | (.value[1] | tonumber * 1000 | round)][0])
      })) as $checks
      | {
          updatedAt: (now | todate),
          up: (($checks | length) > 0 and all($checks[]; .up)),
          uptime30d: (if $u == null then null else num($u) end),
          p95Ms: (if $p == null then null else (num($p) | if . == null then null else round end) end),
          lastDeploy: $last,
          checks: $checks
        }
      ' > "$OUT.tmp" && mv "$OUT.tmp" "$OUT"
  fi
  sleep 60
done
