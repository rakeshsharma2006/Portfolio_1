"use client";

import { motion } from "framer-motion";
import type { TimelineEntry } from "@/data/timeline";
import { cn } from "@/lib/utils";
import { popIn, timelineCardLeft, timelineCardRight } from "@/lib/variants";

interface TimelineItemProps {
  entry: TimelineEntry;
  index: number;
}

const TIMELINE_COLOR: Record<TimelineEntry["accent"], string> = {
  emerald: "var(--color-accent)",
  amber: "var(--color-gold)",
  lavender: "var(--color-lavender)",
};

export function TimelineItem({ entry, index }: TimelineItemProps) {
  const isLeft = index % 2 === 0;
  const color = TIMELINE_COLOR[entry.accent];

  return (
    <div className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1fr)_80px_minmax(0,1fr)] md:gap-0">
      <motion.div
        className="z-10 col-start-1 mt-7 flex justify-center md:col-start-2 md:row-start-1"
        variants={popIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-90px" }}
      >
        <span
          className="h-5 w-5 rounded-full border-4 border-[var(--color-bg)]"
          style={{
            background: color,
            boxShadow: `0 0 22px ${color}`,
          }}
        />
      </motion.div>

      <motion.article
        className={cn(
          "glass col-start-2 rounded-[var(--radius-card)] p-6 md:row-start-1",
          isLeft ? "md:col-start-1 md:mr-4" : "md:col-start-3 md:ml-4",
          entry.featured && "border-[rgba(0,255,170,0.34)] shadow-[0_0_40px_rgba(0,255,170,0.12)]",
          entry.featured && "md:p-7"
        )}
        variants={isLeft ? timelineCardLeft : timelineCardRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className="rounded-[var(--radius-pill)] border px-3 py-1 text-xs font-mono font-semibold"
            style={{
              color,
              borderColor: `color-mix(in srgb, ${color} 34%, transparent)`,
              background: `color-mix(in srgb, ${color} 10%, transparent)`,
            }}
          >
            {entry.year}
          </span>
          {entry.present ? (
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[rgba(0,255,170,0.28)] bg-[rgba(0,255,170,0.08)] px-3 py-1 text-xs font-mono font-semibold text-[var(--color-accent)]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              Present
            </span>
          ) : null}
        </div>

        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--color-muted)]">
          {entry.role}
        </p>
        <h3 className="mt-2 text-xl font-bold text-[var(--color-text)]">
          {entry.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
          {entry.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-white/[0.03] px-3 py-1 text-xs text-[var(--color-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
}
