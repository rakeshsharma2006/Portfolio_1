"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "@/lib/variants";

const TECH_ROW_1 = [
  { name: "Flutter", emoji: "🐦" },
  { name: "Dart", emoji: "🎯" },
  { name: "React", emoji: "⚛️" },
  { name: "Next.js", emoji: "▲" },
  { name: "Node.js", emoji: "🟩" },
  { name: "TypeScript", emoji: "🔷" },
];

const TECH_ROW_2 = [
  { name: "Firebase", emoji: "🔥" },
  { name: "Supabase", emoji: "⚡" },
  { name: "TailwindCSS", emoji: "🌊" },
  { name: "Figma", emoji: "🎨" },
  { name: "PostgreSQL", emoji: "🐘" },
  { name: "Docker", emoji: "🐳" },
];

interface TechPillProps {
  name: string;
  emoji: string;
}

function TechPill({ name, emoji }: TechPillProps) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-pill)] glass border border-[var(--color-border)] text-sm font-medium whitespace-nowrap mx-3 transition-all duration-200 hover:border-[var(--color-border-accent)] hover:text-[var(--color-accent)] cursor-default select-none"
      style={{ color: "var(--color-muted)" }}>
      <span>{emoji}</span>
      <span>{name}</span>
    </span>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: TechPillProps[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden w-full py-2">
      <div className={reverse ? "marquee-track-reverse flex" : "marquee-track flex"}>
        {doubled.map((item, i) => (
          <TechPill key={`${item.name}-${i}`} {...item} />
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <span className="text-xs font-mono tracking-widest uppercase px-4 py-1.5 rounded-full border border-[var(--color-border)] text-[var(--color-muted)]">
            Tech Stack
          </span>
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold" style={{ color: "var(--color-text)" }}>
            Tools I Work With
          </h2>
          <p className="mt-2 text-sm" style={{ color: "var(--color-muted)" }}>
            From mobile to backend — the full stack.
          </p>
        </motion.div>
      </div>

      {/* Fade masks on edges */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, var(--color-bg), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, var(--color-bg), transparent)",
          }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col gap-4"
        >
          <MarqueeRow items={TECH_ROW_1} />
          <MarqueeRow items={TECH_ROW_2} reverse />
        </motion.div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
