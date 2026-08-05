import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Position in a list — drives a 60ms stagger. */
  index?: number;
  className?: string;
  as?: "div" | "li";
};

/**
 * Scroll-triggered entrance wrapper.
 *
 * Stays a server component: it only emits a class and a stagger index. The
 * hidden start state lives behind `.js-reveal` (set by an inline script in the
 * layout) and the visible state is toggled by `RevealObserver`. That ordering
 * is what guarantees the server HTML is never `opacity: 0` — content stays
 * readable without JS, under reduced motion, and on viewports tall enough that
 * the page never scrolls.
 */
export function Reveal({
  children,
  index = 0,
  className,
  as: Tag = "div",
}: RevealProps) {
  return (
    <Tag
      className={cn("reveal", className)}
      style={{ "--reveal-i": index } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
