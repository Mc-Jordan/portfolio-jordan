import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="nebula container-page flex min-h-[60svh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-6xl font-semibold text-accent-text">404</p>
      <h1 className="mt-4 text-2xl font-semibold md:text-3xl">{t("title")}</h1>
      <p className="mt-3 max-w-[42ch] text-sm text-fg-muted">
        {t("description")}
      </p>
      <ButtonLink href="/" className="mt-8">
        {t("cta")}
      </ButtonLink>
    </div>
  );
}
