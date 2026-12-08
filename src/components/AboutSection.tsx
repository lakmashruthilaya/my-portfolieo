"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { DynamicIcon } from "@/components/ui/IconMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo, portfolioStats } from "@/data/personal";

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          title="Turning Raw Data Into Structured, Decision-Ready Insights"
          subtitle="Combining B.Tech engineering fundamentals with SQL data modeling, Snowflake warehousing, and Power BI storytelling."
          accent="emerald"
        />

        {/* Bento Overview + Verifiable Metrics */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <BentoCard
            accent="emerald"
            className="p-6 sm:p-8 lg:col-span-7"
            hoverLift={false}
          >
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Engineering &amp; Analytics Background
            </h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {personalInfo.aboutIntro}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Data Processing",
                "Schema Design",
                "SQL Transformations",
                "Snowflake Warehousing",
                "Power BI KPIs",
                "Python Scripting",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Statistics & Achievements Grid */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {portfolioStats.map((stat, idx) => (
              <BentoCard
                key={stat.id}
                accent={stat.accent}
                delay={idx * 0.05}
                className="flex flex-col justify-between p-5"
              >
                <p
                  className={
                    stat.accent === "emerald"
                      ? "text-3xl font-bold tracking-tight text-emerald-500 dark:text-emerald-400"
                      : "text-3xl font-bold tracking-tight text-purple-600 dark:text-purple-400"
                  }
                >
                  {stat.value}
                </p>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-zinc-500 dark:text-zinc-400">
                    {stat.detail}
                  </p>
                </div>
              </BentoCard>
            ))}
          </div>
        </div>

        {/* Core Focus Bento Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personalInfo.aboutHighlights.map((item, idx) => (
            <BentoCard
              key={item.title}
              accent={idx % 2 === 0 ? "emerald" : "purple"}
              delay={idx * 0.04}
              className="p-5"
            >
              <div
                className={
                  idx % 2 === 0
                    ? "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400"
                }
              >
                <DynamicIcon name={item.iconName} className="h-5 w-5" />
              </div>
              <h4 className="mt-4 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
