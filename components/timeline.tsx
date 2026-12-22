import { timeline, timelineWindow, type TimelineEntry, type YearMonth } from "@/content/site";

const monthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

const start = monthIndex(timelineWindow.from);
const span = monthIndex(timelineWindow.to) - start;
/** Position of the first day of a month, in percent of the window. */
const at = (ym: string) => ((monthIndex(ym) - start) / span) * 100;
/** End of a month = start of the next one. */
const after = (ym: YearMonth) => at(ym) + 100 / span;

type Labels = {
  work: string;
  school: string;
  since: (date: string) => string;
  entry: (id: string) => { org: string; role: string };
  formatMonth: (ym: string) => string;
};

function Bar({ entry, labels }: { entry: TimelineEntry; labels: Labels }) {
  const left = at(entry.from);
  const right = entry.to ? after(entry.to) : at(timelineWindow.to);
  const { org, role } = labels.entry(entry.id);
  // Labels sit over the bar. Bars starting in the right half are labelled
  // from their end so the text never runs past the frame.
  const alignEnd = left > 50;
  const color = !entry.to ? "bg-signal" : entry.kind === "work" ? "bg-ink" : "bg-bar-muted";

  return (
    <div className="relative h-[46px]">
      <span
        className="absolute top-0 whitespace-nowrap"
        style={alignEnd ? { right: `${100 - right}%` } : { left: `${left}%` }}
      >
        <b className="font-semibold">{org}</b> · {role}
        {!entry.to ? ` · ${labels.since(labels.formatMonth(entry.from))}` : null}
      </span>
      <div
        className={`absolute top-[26px] h-2.5 ${color}`}
        style={{ left: `${left}%`, width: `max(6px, ${right - left}%)` }}
      />
    </div>
  );
}

export function Timeline({ labels }: { labels: Labels }) {
  const years = [];
  for (let y = Number(timelineWindow.from.slice(0, 4)) + 1; y < Number(timelineWindow.to.slice(0, 4)); y++) {
    years.push(y);
  }
  const group = (kind: TimelineEntry["kind"]) => timeline.filter((e) => e.kind === kind);

  return (
    <div className="overflow-x-auto overflow-y-hidden">
      <div className="flex min-w-[720px] flex-col gap-1.5 text-sm">
        <span className="label pb-0.5 pt-1">{labels.work}</span>
        {group("work").map((e) => (
          <Bar key={e.id} entry={e} labels={labels} />
        ))}
        <div className="h-3.5" />
        <span className="label pb-0.5 pt-1">{labels.school}</span>
        {group("school").map((e) => (
          <Bar key={e.id} entry={e} labels={labels} />
        ))}
        <div className="relative mt-2 h-6 border-t border-ink font-mono text-xs text-ink-3" aria-hidden>
          {years.map((y) => (
            <span key={y} className="absolute top-1.5 -translate-x-1/2" style={{ left: `${at(`${y}-01`)}%` }}>
              {y}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
