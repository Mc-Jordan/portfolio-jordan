import { useTranslations } from "next-intl";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { Starfield } from "@/components/ui/starfield";
import { ButtonLink } from "@/components/ui/button";

/**
 * Server component. The entrance is a CSS animation with `both` fill mode, so
 * the markup is present and readable in the initial HTML — the <h1> is the LCP
 * element and must never depend on hydration to become visible.
 */
export function Hero() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="nebula relative -mt-16 flex min-h-svh items-center overflow-hidden pt-16 md:-mt-20 md:pt-20"
    >
      <Starfield className="pointer-events-none absolute inset-0 size-full" />

      {/* Fades the starfield into the page below so the seam is invisible. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg"
      />

      <div className="container-page relative py-20">
        <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 text-xs text-fg-muted backdrop-blur-sm">
          <MapPin
            className="size-3.5 text-accent-text"
            strokeWidth={2}
            aria-hidden
          />
          {t("eyebrow")}
        </p>

        <h1
          id="hero-heading"
          className="animate-rise mt-6 text-[clamp(2.5rem,9vw,5.5rem)] font-semibold leading-[0.95]"
          style={{ animationDelay: "80ms" }}
        >
          Jordan Nandjo
        </h1>

        <p
          className="animate-rise mt-4 font-display text-[clamp(1.125rem,3.2vw,1.75rem)] font-medium text-accent-text"
          style={{ animationDelay: "160ms" }}
        >
          {t("role")}
        </p>

        <p
          className="animate-rise mt-6 max-w-[56ch] text-base leading-relaxed text-fg-muted md:text-lg"
          style={{ animationDelay: "240ms" }}
        >
          {t("tagline")}
        </p>

        <div
          className="animate-rise mt-10 flex flex-wrap gap-3"
          style={{ animationDelay: "320ms" }}
        >
          <ButtonLink href="#projects">
            {t("ctaProjects")}
            <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
          </ButtonLink>
          <ButtonLink href="#contact" variant="outline">
            {t("ctaContact")}
          </ButtonLink>
        </div>
      </div>

      <a
        href="#about"
        className="animate-rise absolute inset-x-0 bottom-6 mx-auto hidden w-fit items-center gap-2 text-xs text-fg-subtle transition-colors duration-200 hover:text-fg md:flex"
        style={{ animationDelay: "500ms" }}
      >
        <ArrowDown className="size-3.5" strokeWidth={2} aria-hidden />
        {t("scrollHint")}
      </a>
    </section>
  );
}
