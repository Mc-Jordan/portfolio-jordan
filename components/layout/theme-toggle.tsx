"use client";

import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";

/**
 * Which icon shows is decided in CSS from the `dark` class on <html>, not from
 * React state. That avoids the usual `mounted` flag — the server cannot know
 * the resolved theme, and flipping a state in an effect to find out is both a
 * lint error and an extra render. The label follows the same rule: only the
 * branch matching the current theme is in the accessibility tree, because
 * `hidden` resolves to `display: none`.
 */
export function ThemeToggle() {
  const t = useTranslations("theme");
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
    >
      <Sun
        className="hidden size-[1.125rem] dark:block"
        strokeWidth={1.75}
        aria-hidden
      />
      <Moon
        className="size-[1.125rem] dark:hidden"
        strokeWidth={1.75}
        aria-hidden
      />
      <span className="sr-only dark:hidden">
        {t("toggle", { mode: t("dark") })}
      </span>
      <span className="sr-only hidden dark:inline">
        {t("toggle", { mode: t("light") })}
      </span>
    </button>
  );
}
