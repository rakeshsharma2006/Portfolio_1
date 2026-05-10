"use client";

import { motion } from "framer-motion";
import { slideRight } from "@/lib/variants";
import type { Challenge } from "@/data/projects";

interface ChallengeCardProps {
  challenge: Challenge;
  index: number;
}

export function ChallengeCard({ challenge, index }: ChallengeCardProps) {
  return (
    <motion.div
      variants={slideRight}
      className="relative flex gap-6 md:gap-10 p-6 md:p-8 rounded-2xl glass border border-white/5"
    >
      <div className="hidden md:block shrink-0">
        <span className="text-4xl font-bold opacity-10 font-mono tracking-tighter" style={{ color: "var(--color-text)" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex-1 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h4 className="text-xl font-bold text-[var(--color-text)]">
            {challenge.title}
          </h4>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/20">
              Challenge
            </span>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              {challenge.problem}
            </p>
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20">
              Solution
            </span>
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              {challenge.solution}
            </p>
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--color-gold)]/10 text-[var(--color-gold)] border border-[var(--color-gold)]/20">
              Result
            </span>
            <p className="text-sm italic text-[var(--color-gold)] leading-relaxed">
              {challenge.impact}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
