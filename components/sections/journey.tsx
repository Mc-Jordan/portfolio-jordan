import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { journey, type JourneyKind } from "@/content/profile";

const GROUPS: JourneyKind[] = ["work", "education"];

export function Journey() {
  const t = useTranslations("journey");

  return (
    <Section
      id="journey"
      kicker={t("kicker")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {GROUPS.map((group) => {
          const entries = journey.filter((entry) => entry.kind === group);
          if (entries.length === 0) return null;

          return (
            <section key={group} aria-labelledby={`journey-${group}`}>
              <h3
                id={`journey-${group}`}
                className="mb-8 text-sm font-semibold uppercase tracking-[0.14em] text-fg-subtle"
              >
                {t(`groups.${group}` as "groups.work")}
              </h3>

              <ol className="relative">
                {/* Rail behind the markers; decorative only. */}
                <span
                  aria-hidden
                  className="absolute inset-y-2 left-[7px] w-px bg-border"
                />
                {entries.map((entry, index) => (
                  <Reveal
                    key={entry.id}
                    as="li"
                    index={index}
                    className="relative pb-10 pl-8 last:pb-0"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-accent-text bg-bg"
                    />
                    <p className="tabular text-xs uppercase tracking-[0.12em] text-fg-subtle">
                      {t(
                        `items.${entry.id}.period` as "items.chillo-tech.period",
                      )}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-semibold">
                      {t(`items.${entry.id}.title` as "items.chillo-tech.title")}
                    </h4>
                    <p className="mt-1 text-sm text-accent-text">
                      {t(`items.${entry.id}.org` as "items.chillo-tech.org")}
                    </p>
                    <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fg-muted">
                      {t(
                        `items.${entry.id}.description` as "items.chillo-tech.description",
                      )}
                    </p>
                  </Reveal>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
