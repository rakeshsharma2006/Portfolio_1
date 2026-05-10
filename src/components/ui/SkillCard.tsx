"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Skill } from "@/data/skills";
import { SKILL_LEVEL_META } from "@/data/skills";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  skill: Skill;
  index: number;
}

const FILL_COLOR: Record<Skill["level"], string> = {
  Expert: "var(--color-accent)",
  Advanced: "rgba(0,255,170,0.7)",
  Intermediate: "var(--color-gold)",
  Learning: "var(--color-lavender)",
};

const BADGE_CLASS: Record<Skill["level"], string> = {
  Expert: "border-[rgba(0,255,170,0.25)] bg-[rgba(0,255,170,0.08)] text-[var(--color-accent)]",
  Advanced: "border-[rgba(0,255,170,0.2)] bg-[rgba(0,255,170,0.06)] text-[rgba(0,255,170,0.82)]",
  Intermediate:
    "border-[rgba(255,200,50,0.25)] bg-[rgba(255,200,50,0.08)] text-[var(--color-gold)]",
  Learning:
    "border-[rgba(255,200,50,0.25)] bg-[rgba(255,200,50,0.08)] text-[var(--color-gold)]",
};

export function SkillCard({ skill, index }: SkillCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const meta = SKILL_LEVEL_META[skill.level];
  const fillColor = FILL_COLOR[skill.level];

  return (
    <motion.div
      ref={ref}
      className="group rounded-xl border border-[var(--color-border)] bg-[rgba(13,13,26,0.45)] p-4 transition-colors duration-300 hover:border-[var(--color-border-accent)]"
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.015 }}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold leading-snug text-[var(--color-text)]">
          {skill.name}
        </h3>
        <span
          className={cn(
            "shrink-0 rounded-[var(--radius-pill)] border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wide",
            BADGE_CLASS[skill.level]
          )}
        >
          {skill.level}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/[0.04] ring-1 ring-white/[0.04]">
        <motion.div
          className="h-full rounded-full group-hover:shadow-[0_0_16px_rgba(0,255,170,0.45)]"
          style={{ background: fillColor }}
          initial={{ width: "0%" }}
          animate={{ width: inView ? `${meta.value}%` : "0%" }}
          transition={{ duration: 1, delay: 0.12 + index * 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}
