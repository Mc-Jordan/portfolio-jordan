import type { Range } from "@/content/cases";

type Props = {
  title: string;
  legend: string;
  unit: string;
  rows: { label: string; range: Range; highlight?: boolean }[];
  axisMax: number;
  ticks: number[];
  locale: string;
  medianLabel: string;
};

const pct = (v: number, max: number) => `${(v / max) * 100}%`;

/** Min-max line with a median tick, one row per period. */
export function RangeChart({ title, legend, unit, rows, axisMax, ticks, locale, medianLabel }: Props) {
  const nf = new Intl.NumberFormat(locale);
  return (
    <figure className="m-0 flex flex-col gap-[18px]">
      <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-1.5 font-mono text-[13px]">
        <span>
          <b className="font-medium">{title}</b> <span className="text-ink-3">· {legend}</span>
        </span>
        <span className="text-ink-3">{unit}</span>
      </figcaption>
      <div className="flex flex-col gap-1.5 font-mono text-xs">
        {rows.map((row) => (
          <div key={row.label} className="flex items-end gap-4">
            <span className="w-14 shrink-0 pb-1.5 text-ink-2">{row.label}</span>
            <div
              className="relative h-[46px] flex-1"
              role="img"
              aria-label={`${row.label}: ${nf.format(row.range.min)}-${nf.format(row.range.max)} ${unit}, ${medianLabel} ${nf.format(row.range.median)}`}
            >
              <span
                className="absolute top-0 -translate-x-1/2 font-medium"
                style={{ left: pct(row.range.median, axisMax) }}
              >
                {nf.format(row.range.median)}
              </span>
              <div
                className={`absolute ${row.highlight ? "fill-in top-[30px] h-1 bg-signal" : "top-[31px] h-0.5 bg-bar-muted"}`}
                style={{ left: pct(row.range.min, axisMax), width: pct(row.range.max - row.range.min, axisMax) }}
              />
              <div
                className="absolute top-[22px] -ml-px h-5 w-[3px] bg-ink"
                style={{ left: pct(row.range.median, axisMax) }}
              />
            </div>
          </div>
        ))}
        <div className="flex gap-4" aria-hidden>
          <span className="w-14 shrink-0" />
          <div className="relative h-5 flex-1 border-t border-rule text-ink-3">
            {ticks.map((tick) => (
              <span
                key={tick}
                className={`absolute top-[5px] ${tick === 0 ? "" : "-translate-x-1/2"}`}
                style={{ left: pct(tick, axisMax) }}
              >
                {nf.format(tick)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
