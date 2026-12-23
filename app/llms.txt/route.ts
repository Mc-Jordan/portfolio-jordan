import { cases } from "@/content/cases";
import { certifications, repoUrl, siteUrl, social } from "@/content/site";
import { caseName } from "@/components/case-row";
import en from "@/messages/en.json";

// Plain-text summary for language-model crawlers (llmstxt.org), built from
// the same data as the pages so the two never drift apart.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Jordan Nandjo",
    "",
    `> ${en.meta.description}`,
    "",
    `${en.hero.title} ${en.hero.lede}`,
    "",
    `- Now: ${en.hero.nowValue}`,
    `- Before: ${en.hero.beforeValue}`,
    `- Certifications: ${certifications.map((c) => `${c.fullName} (${c.issuerName}, ${c.date})`).join("; ")}`,
    `- Based in: ${en.hero.basedValue}`,
    "",
    "## Case studies",
    "",
    ...cases.map(
      (c) => `- [${caseName(c, "en")}: ${c.copy.en.title}](${siteUrl}/en/work/${c.id}/): ${c.copy.en.summary}`,
    ),
    "",
    "## Contact",
    "",
    `- Email: ${social.email}`,
    `- GitHub: ${social.github}`,
    `- LinkedIn: ${social.linkedin}`,
    "",
    "## Optional",
    "",
    `- [French version](${siteUrl}/fr/)`,
    `- [Source code of this site](${repoUrl})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
