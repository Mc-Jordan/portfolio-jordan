import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
import { LocaleLink } from "./locale-link";
import { StatusDot } from "./status-dot";

export const sections = [
  { key: "cases", hash: "cases" },
  { key: "site", hash: "site" },
  { key: "journey", hash: "journey" },
  { key: "contact", hash: "contact" },
] as const;

export async function SiteHeader({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "header" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <header className="border-b border-ink">
      <div className="container-page flex items-center justify-between gap-x-8 py-2.5">
        {/* Fixed layout per breakpoint: rows must not depend on which font has loaded. */}
        <Link href="/" className="flex flex-col gap-y-0.5 lg:flex-row lg:items-baseline lg:gap-x-3.5">
          <span className="whitespace-nowrap text-base font-bold tracking-[0.03em] [font-stretch:120%]">JORDAN NANDJO</span>
          <span className="whitespace-nowrap font-mono text-[13px] text-ink-2">{t("role")}</span>
        </Link>
        <div className="flex shrink-0 items-center gap-x-6 whitespace-nowrap font-mono text-[13px] text-ink-2">
          <Link href="/status" className="hidden sm:block">
            <StatusDot />
          </Link>
          <span className="hidden md:inline">{t("where")}</span>
          <LocaleLink />
          <ThemeToggle />
        </div>
      </div>
      <nav aria-label={nav("sections")} className="border-t border-rule">
        <div className="container-page grid grid-cols-2 gap-x-6 font-mono text-[13px] md:flex md:gap-x-9">
          {sections.map((s, i) => (
            <Link key={s.key} href={`/#${s.hash}`} className="flex gap-2 whitespace-nowrap py-3 hover:text-signal-text">
              <span className="text-signal-text">{String(i + 1).padStart(2, "0")}</span>
              {nav(s.key)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
