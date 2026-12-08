import { Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/data/personal";
import { isConfiguredUrl } from "@/lib/utils";

export function Footer() {
  const hasGithub = isConfiguredUrl(personalInfo.githubUrl);
  const hasLinkedin = isConfiguredUrl(personalInfo.linkedinUrl);

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            SQL · Snowflake · Power BI · Python · {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a href="#home" className="hover:text-emerald-500">
            Home
          </a>
          <a href="#about" className="hover:text-emerald-500">
            About
          </a>
          <a href="#skills" className="hover:text-emerald-500">
            Skills
          </a>
          <a href="#projects" className="hover:text-emerald-500">
            Projects
          </a>
          <a
            href={personalInfo.resumePdfPath}
            download="Lakma_Shruthilaya_Resume.pdf"
            className="inline-flex items-center gap-1 text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={hasGithub ? personalInfo.githubUrl : "#github-activity"}
            target={hasGithub ? "_blank" : undefined}
            rel={hasGithub ? "noopener noreferrer" : undefined}
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-500 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={hasLinkedin ? personalInfo.linkedinUrl : "#contact"}
            target={hasLinkedin ? "_blank" : undefined}
            rel={hasLinkedin ? "noopener noreferrer" : undefined}
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-purple-500/40 hover:text-purple-400 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-500 dark:border-zinc-800 dark:bg-[#141418] dark:text-zinc-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
