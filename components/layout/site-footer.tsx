import { useTranslations } from "next-intl";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { social } from "@/content/profile";

export function SiteFooter() {
  const t = useTranslations("footer");
  const tc = useTranslations("contact");

  const links = [
    { href: social.github, label: tc("githubLabel"), Icon: GithubIcon },
    { href: social.linkedin, label: tc("linkedinLabel"), Icon: LinkedinIcon },
    { href: `mailto:${social.email}`, label: tc("emailLabel"), Icon: Mail },
  ];

  return (
    <footer className="border-t border-border py-12">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-base font-semibold">
              Jordan Nandjo
            </p>
            <p className="mt-1 text-sm text-fg-muted">{t("tagline")}</p>
          </div>

          <ul className="flex items-center gap-1">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto:") ? undefined : "noreferrer noopener"
                  }
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
                >
                  <Icon className="size-[1.125rem]" strokeWidth={1.75} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-border pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular">
            {t("rights", { year: String(new Date().getFullYear()) })}
          </p>
          <div className="flex items-center gap-4">
            <p>{t("builtWith")}</p>
            <a
              href="#hero"
              className="inline-flex min-h-11 items-center gap-1.5 text-fg-muted transition-colors duration-200 hover:text-fg"
            >
              <ArrowUp className="size-3.5" strokeWidth={2} aria-hidden />
              {t("backToTop")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
