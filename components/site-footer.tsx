import { getTranslations } from "next-intl/server";
import { buildSha, repoUrl } from "@/content/site";

export async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const commitUrl = buildSha === "local" ? repoUrl : `${repoUrl}/commit/${buildSha}`;

  return (
    <footer className="border-t border-ink">
      <div className="container-page flex flex-wrap justify-between gap-x-6 gap-y-2 py-[18px] font-mono text-xs text-ink-2">
        <span>© 2026 Jordan Nandjo</span>
        <span>
          <a href={commitUrl} className="link">
            {t("build", { sha: buildSha })}
          </a>{" "}
          · {t("served")}
        </span>
        <span>{t("trackers")}</span>
      </div>
    </footer>
  );
}
