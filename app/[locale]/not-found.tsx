import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="container-page flex min-h-[60svh] flex-col justify-center gap-6 py-24">
      <span className="font-mono text-[13px] text-signal-text">404</span>
      <h1 className="m-0 max-w-[18ch] text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-[-0.03em] [font-stretch:112%]">
        {t("title")}
      </h1>
      <p className="m-0 text-ink-2">{t("description")}</p>
      <Link href="/" className="link self-start font-medium">
        {t("cta")} →
      </Link>
    </div>
  );
}
