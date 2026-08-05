"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import {
  projects,
  projectCategories,
  social,
  type ProjectCategory,
} from "@/content/profile";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "all";

export function Projects() {
  const t = useTranslations("projects");
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  );

  const filters: Filter[] = ["all", ...projectCategories];

  return (
    <Section
      id="projects"
      kicker={t("kicker")}
      title={t("title")}
      subtitle={t("subtitle")}
    >
      <div
        role="group"
        aria-label={t("filterLabel")}
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map((value) => {
          const isActive = filter === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={isActive}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-200",
                isActive
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border text-fg-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {value === "all"
                ? t("all")
                : t(`categories.${value}` as "categories.backend")}
            </button>
          );
        })}
      </div>

      <motion.ul
        layout={!reduced}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => {
            const title = t(
              `items.${project.id}.title` as "items.mediclinic.title",
            );
            return (
              <motion.li
                key={project.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <article
                  className={cn(
                    "flex h-full flex-col rounded-2xl border bg-surface p-6 transition-colors duration-300 hover:border-accent-text",
                    // Shipped work earns a stronger frame than practice repos.
                    project.production
                      ? "border-accent-text/40"
                      : "border-border",
                  )}
                >
                  {project.production ? (
                    <p className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-glow/12 px-2.5 py-1 text-[0.6875rem] font-medium text-accent-text">
                      <span
                        aria-hidden
                        className="size-1.5 rounded-full bg-accent-text"
                      />
                      {t("productionBadge")}
                    </p>
                  ) : null}
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">
                    {t(
                      `items.${project.id}.description` as "items.mediclinic.description",
                    )}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface-2 px-2 py-1 text-[0.6875rem] text-fg-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Professional work has no public repo — only a live link. */}
                  <div className="mt-6 flex items-center gap-4 border-t border-border pt-4">
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={t("viewCodeFor", { project: title })}
                        className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted transition-colors duration-200 hover:text-accent-text"
                      >
                        <GithubIcon className="size-4" aria-hidden />
                        {t("viewCode")}
                      </a>
                    ) : null}
                    {project.site ? (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={t("viewSiteFor", { project: title })}
                        className="inline-flex min-h-11 items-center gap-2 text-sm text-fg-muted transition-colors duration-200 hover:text-accent-text"
                      >
                        <ArrowUpRight
                          className="size-4"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        {t("viewSite")}
                      </a>
                    ) : null}
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 ? (
        <p className="py-12 text-center text-sm text-fg-muted">{t("empty")}</p>
      ) : null}

      <div className="mt-10">
        <a
          href={social.github}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-accent-text transition-opacity duration-200 hover:opacity-80"
        >
          {t("more")}
          <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden />
        </a>
      </div>
    </Section>
  );
}
