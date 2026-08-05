import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

/**
 * One vertical rhythm for every section, and one heading shape.
 * Sections render an <h2>; the page owns the single <h1> in the hero.
 */
export function Section({
  id,
  kicker,
  title,
  subtitle,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("py-20 md:py-28", className)}
    >
      <div className="container-page">
        <header className="mb-12 md:mb-16">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent-text">
            {kicker}
          </p>
          <h2
            id={`${id}-heading`}
            className="text-3xl font-semibold md:text-4xl lg:text-[2.75rem]"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-fg-muted">
              {subtitle}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
