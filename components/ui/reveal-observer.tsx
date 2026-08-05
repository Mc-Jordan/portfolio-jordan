"use client";

import { useEffect } from "react";

/**
 * Reveals every `.reveal` element as it enters the viewport.
 *
 * Renders nothing. Elements are unobserved once shown, so this costs one
 * IntersectionObserver for the life of the page and no scroll listener.
 * If this component never runs, `.js-reveal` is still on <html> from the inline
 * script — so a `<noscript>` rule in the layout puts the content back.
 */
export function RevealObserver() {
  useEffect(() => {
    const elements =
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return null;
}
