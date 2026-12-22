import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { SectionHead, Row } from "@/components/section-head";
import { DeployTrace } from "@/components/deploy-trace";
import { StatusBoard } from "@/components/status-board";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("statusTitle"),
    description: t("statusDescription"),
    alternates: { canonical: `/${locale}/status/`, languages: { en: "/en/status/", fr: "/fr/status/" } },
  };
}

export default async function StatusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale, namespace: "status" });

  return (
    <div className="container-page flex flex-col gap-12 pb-28 pt-16 md:pt-24">
      <SectionHead index="//" title={t("title")} aside={t("aside")} as="h1" />
      <StatusBoard />
      <DeployTrace />
      <Row meta={<span className="text-ink-3">{t("method")}</span>}>
        <div className="prose-case flex flex-col gap-3 text-ink-2">
          <p>{t("methodText")}</p>
          <p>{t("limit")}</p>
        </div>
      </Row>
    </div>
  );
}
