import Image from "next/image";
import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { avatar } from "@/content/profile";

export function About() {
  const t = useTranslations("about");

  return (
    <Section id="about" kicker={t("kicker")} title={t("title")}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        {avatar ? (
          <Reveal className="md:col-span-4 lg:col-span-3">
            <div className="relative mx-auto w-40 md:mx-0 md:w-full md:max-w-[11.25rem]">
              {/* Decorative halo, tying the portrait to the cosmic theme. */}
              <div
                aria-hidden
                className="absolute -inset-3 rounded-full bg-accent-glow/20 blur-2xl"
              />
              <Image
                src={avatar.src}
                width={avatar.width}
                height={avatar.height}
                alt={t("portraitAlt")}
                sizes="(min-width: 768px) 180px, 160px"
                className="relative aspect-square w-full rounded-full border border-border object-cover"
              />
            </div>
          </Reveal>
        ) : null}

        <div
          className={
            avatar
              ? "space-y-5 md:col-span-8 lg:col-span-8 lg:col-start-5"
              : "space-y-5 md:col-span-8 md:col-start-4"
          }
        >
          {(["p1", "p2", "p3"] as const).map((key, index) => (
            <Reveal key={key} index={index}>
              <p className="max-w-[68ch] text-base leading-[1.75] text-fg-muted md:text-lg">
                {t(key)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
