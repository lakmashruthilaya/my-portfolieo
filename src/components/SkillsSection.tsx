"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { DynamicIcon } from "@/components/ui/IconMap";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Skills"
          title="Core Data, Database & Analytics Stack"
          subtitle="Structured around my resume skills—with every category configurable in src/data/skills.ts."
          accent="purple"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const isEmerald = category.accent === "emerald";
            return (
              <BentoCard
                key={category.id}
                accent={category.accent}
                delay={idx * 0.05}
                className="p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <span
                    className={
                      isEmerald
                        ? "rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
                        : "rounded-full bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-600 dark:text-purple-400"
                    }
                  >
                    {category.skills.length}{" "}
                    {category.skills.length === 1 ? "Skill" : "Skills"}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900/50 dark:hover:border-zinc-700"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={
                              isEmerald
                                ? "flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400"
                            }
                          >
                            <DynamicIcon name={skill.iconName} className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {skill.name}
                          </span>
                        </div>
                        {skill.isPlaceholder ? (
                          <PlaceholderBadge label="Editable" />
                        ) : (
                          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                            {skill.level}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
