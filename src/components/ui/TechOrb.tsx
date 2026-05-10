"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type TechOrbAccent = "emerald" | "amber" | "lavender";

interface TechOrbProps {
  name: string;
  mark: string;
  category: string;
  accent: TechOrbAccent;
  delay: number;
  duration: number;
  className?: string;
}

const ORB_COLOR: Record<TechOrbAccent, string> = {
  emerald: "var(--color-accent)",
  amber: "var(--color-gold)",
  lavender: "var(--color-lavender)",
};

export function TechOrb({
  name,
  mark,
  category,
  accent,
  delay,
  duration,
  className,
}: TechOrbProps) {
  const color = ORB_COLOR[accent];

  return (
    <motion.div
      className={cn("group relative", className)}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        y: { duration, delay, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: 0.35, delay },
        scale: { duration: 0.35, delay },
      }}
      whileHover={{ scale: 1.08 }}
    >
      <div
        tabIndex={0}
        className="flex min-w-[132px] cursor-default select-none items-center gap-3 rounded-2xl border bg-[rgba(13,13,26,0.68)] px-4 py-3 backdrop-blur-xl outline-none transition-all duration-300 focus-visible:ring-2"
        style={{
          borderColor: `color-mix(in srgb, ${color} 24%, transparent)`,
          boxShadow: `0 0 24px color-mix(in srgb, ${color} 10%, transparent)`,
        }}
      >
        <span
          className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black"
          style={{
            color,
            background: `color-mix(in srgb, ${color} 12%, transparent)`,
          }}
        >
          {mark}
        </span>
        <span className="text-sm font-semibold text-[var(--color-text)]">{name}</span>
      </div>

      <span
        className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--color-border)] bg-[rgba(7,7,15,0.96)] px-3 py-1 text-[11px] font-mono text-[var(--color-muted)] opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {category}
      </span>
    </motion.div>
  );
}
