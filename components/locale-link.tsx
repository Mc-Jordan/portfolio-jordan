"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Link to the same page in the other language. */
export function LocaleLink() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const other = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;

  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      lang={other}
      aria-label={t("otherName")}
      className="link flex min-h-11 items-center text-ink-2"
    >
      {t("other")}
    </Link>
  );
}
