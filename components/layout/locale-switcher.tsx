"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const t = useTranslations("localeSwitcher");
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "inline-flex items-center rounded-full border border-border p-0.5",
        isPending && "opacity-60",
      )}
    >
      {routing.locales.map((locale: Locale) => {
        const isActive = locale === active;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-current={isActive ? "true" : undefined}
            disabled={isActive || isPending}
            onClick={() =>
              startTransition(() => router.replace(pathname, { locale }))
            }
            className={cn(
              "min-h-9 cursor-pointer rounded-full px-3 text-xs font-medium uppercase tracking-wider transition-colors duration-200",
              isActive
                ? "bg-accent text-accent-fg"
                : "text-fg-muted hover:text-fg",
              isActive && "cursor-default",
            )}
          >
            <span className="sr-only">{t(locale)}</span>
            <span aria-hidden>{locale}</span>
          </button>
        );
      })}
    </div>
  );
}
