"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectItems } from "@/data/projects";
import { cn, isConfiguredUrl } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Data Warehouse",
  "BI & Analytics",
  "Sample Template",
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projectItems
      : projectItems.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            badge="Featured Projects"
            title="Data Warehousing & Sales Analytics Case Studies"
            subtitle="Highlighting projects from my resume alongside a configurable sample template in src/data/projects.ts."
            accent="purple"
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all",
                    active
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-zinc-200 bg-white/80 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-400 dark:hover:border-zinc-700",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const hasGithub = isConfiguredUrl(project.githubUrl);
              const hasLive = isConfiguredUrl(project.liveUrl);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <BentoCard
                    accent={idx % 2 === 0 ? "emerald" : "purple"}
                    className="flex h-full flex-col overflow-hidden"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-950 dark:border-zinc-800">
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-2">
                        <span className="rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-semibold text-zinc-100 backdrop-blur-md">
                          {project.category}
                        </span>
                        {project.isPlaceholder ? (
                          <PlaceholderBadge label="Sample" />
                        ) : null}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                          {project.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                        {project.period}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/25 dark:text-emerald-300"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Case Study
                        </button>

                        {hasGithub ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            Code
                          </a>
                        ) : null}

                        {hasLive ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-purple-500/35 bg-purple-500/10 px-3 py-2 text-xs font-medium text-purple-700 transition-colors hover:bg-purple-500/20 dark:text-purple-300"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            Demo
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </BentoCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#141418]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {activeProject.category} · {activeProject.period}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50"
              >
                {activeProject.title}
              </h3>

              <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                <Image
                  src={activeProject.thumbnail}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {activeProject.description}
              </p>

              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Implementation Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-700 dark:text-zinc-200">
                {activeProject.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {!isConfiguredUrl(activeProject.githubUrl) &&
              !isConfiguredUrl(activeProject.liveUrl) ? (
                <p className="mt-5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                  Tip: Add <code>githubUrl</code> or <code>liveUrl</code> for this
                  project in <code>src/data/projects.ts</code> to display external
                  repository and live demo links.
                </p>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
