"use client";

import {
  Award,
  ExternalLink,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { BentoCard } from "@/components/ui/BentoCard";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certificationItems, educationItems } from "@/data/education";
import { personalInfo } from "@/data/personal";
import { isConfiguredUrl } from "@/lib/utils";

const HEATMAP_PATTERN = [
  1, 2, 0, 3, 2, 1, 4, 2, 0, 1, 3, 2, 4, 3, 1, 2, 0, 2, 3, 4, 2, 1, 3, 2, 1,
  0, 2, 4,
];

export function CredentialsSection() {
  const hasGithub = isConfiguredUrl(personalInfo.githubUrl);

  return (
    <section id="credentials" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Education & Certifications"
          title="Academic Credentials & Verified Certifications"
          subtitle="Educational milestones and verified HackerRank SQL certificates from Lakma Shruthilaya's resume."
          accent="emerald"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <GraduationCap className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              Education
            </h3>
            {educationItems.map((edu, idx) => (
              <BentoCard
                key={edu.id}
                accent="emerald"
                delay={idx * 0.05}
                className="p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-50">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {edu.score}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-purple-500" aria-hidden="true" />
                    {edu.location}
                  </span>
                  <span>Class of {edu.year}</span>
                </div>
              </BentoCard>
            ))}
          </div>

          {/* Certifications & GitHub Column */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Award className="h-4 w-4 text-purple-500" aria-hidden="true" />
              Verified Certifications
            </h3>
            {certificationItems.map((cert, idx) => (
              <BentoCard
                key={cert.id}
                accent="purple"
                delay={idx * 0.06}
                className="p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                      {cert.issuer} · Issued {cert.date}
                    </p>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-purple-500/35 bg-purple-500/10 px-2.5 py-1.5 text-xs font-semibold text-purple-700 transition-colors hover:bg-purple-500/20 dark:text-purple-300"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </BentoCard>
            ))}

            {/* GitHub Activity / Contribution Card */}
            <BentoCard
              accent="emerald"
              className="p-5 sm:p-6"
              hoverLift={false}
            >
              <div id="github-activity" className="scroll-mt-24">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4 text-emerald-500" />
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                      GitHub &amp; Code Activity
                    </h4>
                  </div>
                  {!hasGithub ? <PlaceholderBadge label="Add Handle" /> : null}
                </div>

                {/* Decorative activity grid preview */}
                <div
                  aria-hidden="true"
                  className="mt-4 grid grid-cols-14 gap-1.5 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  {HEATMAP_PATTERN.map((level, i) => (
                    <span
                      key={i}
                      className={
                        level === 0
                          ? "h-3 rounded-sm bg-zinc-200 dark:bg-zinc-800"
                          : level === 1
                            ? "h-3 rounded-sm bg-emerald-500/25"
                            : level === 2
                              ? "h-3 rounded-sm bg-emerald-500/45"
                              : level === 3
                                ? "h-3 rounded-sm bg-emerald-500/70"
                                : "h-3 rounded-sm bg-emerald-400"
                      }
                    />
                  ))}
                </div>

                {hasGithub ? (
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    View @{personalInfo.githubUsername || "GitHub"} Contributions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Set <code>githubUrl</code> and <code>githubUsername</code> in{" "}
                    <code>src/data/personal.ts</code> to link your live GitHub
                    contributions.
                  </p>
                )}
              </div>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
