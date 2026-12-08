"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import Image from "next/image";
import { useEffect, useState } from "react";
import { personalInfo } from "@/data/personal";
import { isConfiguredUrl } from "@/lib/utils";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const hasGithub = isConfiguredUrl(personalInfo.githubUrl);
  const hasLinkedin = isConfiguredUrl(personalInfo.linkedinUrl);

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      {/* Background Ambient Glows & Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(161,161,170,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(161,161,170,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personalInfo.availabilityText}
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] dark:text-zinc-50">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-purple-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
            .{" "}
            <span className="block sm:inline">
              {personalInfo.headline}
            </span>
          </h1>

          {/* Animated Role Text */}
          <div className="mt-4 flex items-center gap-2.5 text-base font-medium text-zinc-700 sm:text-lg dark:text-zinc-300">
            <span className="text-zinc-500 dark:text-zinc-400">Role Focus:</span>
            <div className="relative h-7 min-w-[230px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 font-semibold text-purple-600 dark:text-purple-400"
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {personalInfo.summary}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.resumePdfPath}
              download="Lakma_Shruthilaya_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-900 transition-all hover:-translate-y-0.5 hover:border-purple-500/50 dark:border-zinc-700 dark:bg-[#141418] dark:text-zinc-100 dark:hover:border-purple-400/50"
            >
              <Download className="h-4 w-4 text-purple-500" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Social & Contact Quick Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <a
              href={hasGithub ? personalInfo.githubUrl : "#github-activity"}
              target={hasGithub ? "_blank" : undefined}
              rel={hasGithub ? "noopener noreferrer" : undefined}
              title={
                hasGithub
                  ? "Open GitHub Profile"
                  : "GitHub URL placeholder — jump to GitHub section"
              }
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/70 px-3 py-2 text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{hasGithub ? "GitHub" : "GitHub (Setup)"}</span>
            </a>

            <a
              href={hasLinkedin ? personalInfo.linkedinUrl : "#contact"}
              target={hasLinkedin ? "_blank" : undefined}
              rel={hasLinkedin ? "noopener noreferrer" : undefined}
              title={
                hasLinkedin
                  ? "Open LinkedIn Profile"
                  : "LinkedIn URL placeholder — jump to contact section"
              }
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/70 px-3 py-2 text-zinc-700 transition-colors hover:border-purple-500/40 hover:text-purple-600 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-300 dark:hover:border-purple-400/40 dark:hover:text-purple-400"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>{hasLinkedin ? "LinkedIn" : "LinkedIn (Connect)"}</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white/70 px-3 py-2 text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column — Profile Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm rounded-3xl border border-zinc-200/80 bg-white/80 p-4 shadow-2xl backdrop-blur-xl dark:border-zinc-800/80 dark:bg-[#141418]/90">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-200/60 bg-zinc-950 dark:border-zinc-800">
              <Image
                src={personalInfo.profileImage}
                alt={`${personalInfo.name} profile emblem`}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 360px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/90 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Core Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  SQL · Snowflake · BI
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200/70 bg-zinc-50/90 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Location
                </p>
                <p className="mt-1 flex items-center gap-1 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                  Nizamabad, TS
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
