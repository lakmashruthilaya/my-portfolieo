"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceItems } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Experience & Academic Track"
          title="Applied Data Engineering & Academic Journey"
          subtitle="Vertical timeline combining verified academic project work with an editable placeholder ready for internships and roles."
          accent="emerald"
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-emerald-500/70 via-purple-500/50 to-transparent sm:left-4"
          />

          <div className="space-y-8">
            {experienceItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={
                    item.isPlaceholder
                      ? "absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-amber-400 bg-[#09090B] sm:-left-[31px]"
                      : "absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#09090B] shadow-[0_0_12px_rgba(16,185,129,0.7)] sm:-left-[31px]"
                  }
                >
                  <span
                    className={
                      item.isPlaceholder
                        ? "h-1.5 w-1.5 rounded-full bg-amber-400"
                        : "h-1.5 w-1.5 rounded-full bg-emerald-400"
                    }
                  />
                </span>

                <BentoCard
                  accent={item.isPlaceholder ? "purple" : "emerald"}
                  hoverLift={false}
                  className="p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.period}
                        </span>
                        {item.isPlaceholder ? (
                          <PlaceholderBadge label="Editable Placeholder" />
                        ) : (
                          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                            {item.type}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {item.company}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 text-purple-500" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Responsibilities
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Achievements */}
                  <div className="mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Key Achievements
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-200">
                      {item.achievements.map((ach) => (
                        <li key={ach} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                            aria-hidden="true"
                          />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </BentoCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
