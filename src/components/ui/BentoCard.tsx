"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  accent?: "emerald" | "purple" | "neutral";
  delay?: number;
  hoverLift?: boolean;
}

export function BentoCard({
  children,
  className,
  accent = "emerald",
  delay = 0,
  hoverLift = true,
}: BentoCardProps) {
  const accentBorder =
    accent === "emerald"
      ? "hover:border-emerald-500/40 dark:hover:border-emerald-400/35"
      : accent === "purple"
        ? "hover:border-purple-500/40 dark:hover:border-purple-400/35"
        : "hover:border-zinc-400/40 dark:hover:border-zinc-700";

  const accentGlow =
    accent === "emerald"
      ? "hover:shadow-[0_12px_40px_-15px_rgba(16,185,129,0.22)]"
      : accent === "purple"
        ? "hover:shadow-[0_12px_40px_-15px_rgba(168,85,247,0.22)]"
        : "hover:shadow-lg";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hoverLift ? { y: -3 } : undefined}
      className={cn(
        "group relative overflow-hidden rounded-2xl border transition-all duration-300",
        "border-zinc-200/90 bg-white/85 backdrop-blur-md",
        "dark:border-zinc-800/80 dark:bg-[#141418]/90",
        accentBorder,
        accentGlow,
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100",
          accent === "purple"
            ? "bg-purple-500/15"
            : accent === "emerald"
              ? "bg-emerald-500/15"
              : "bg-zinc-500/10",
        )}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
