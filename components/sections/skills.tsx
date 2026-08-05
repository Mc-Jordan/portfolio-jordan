import { useTranslations } from "next-intl";
import { Container, Database, Layout, Server } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { skillGroups, type SkillGroup } from "@/content/profile";

const ICONS = { Server, Layout, Container, Database } satisfies Record<
  SkillGroup["icon"],
  typeof Server
>;

export function Skills() {
  const t = useTranslations("skills");

  return (
    <Section
      id="skills"
      kicker={t("kicker")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => {
          const Icon = ICONS[group.icon];
          return (
            <Reveal key={group.id} as="li" index={index}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 hover:border-border-strong">
                <Icon
                  className="size-5 text-accent-text"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <h3 className="mt-4 text-base font-semibold">
                  {t(`groups.${group.id}` as "groups.backend")}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-surface-2 px-2 py-1 text-xs text-fg-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
