export function SectionHead({
  index,
  title,
  aside,
  as: Tag = "h2",
}: {
  index: string;
  title: string;
  aside?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-ink pb-5">
      <span className="w-[120px] shrink-0 font-mono text-[13px] text-signal-text">{index}</span>
      <Tag className="min-w-0 flex-[1_1_400px] text-[clamp(36px,3.6vw,52px)] font-semibold leading-none tracking-[-0.03em] [font-stretch:112%]">
        {title}
      </Tag>
      {aside ? <span className="font-mono text-[13px] text-ink-3">{aside}</span> : null}
    </div>
  );
}

/** Left metadata column + content, the grid every block on the site sits on. */
export function Row({
  meta,
  children,
  className = "",
}: {
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-x-6 gap-y-4 ${className}`}>
      <div className="w-[120px] shrink-0 font-mono text-xs text-ink-2">{meta}</div>
      <div className="min-w-0 flex-[1_1_640px]">{children}</div>
    </div>
  );
}
