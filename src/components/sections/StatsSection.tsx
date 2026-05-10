"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Code2, FolderOpen, Star, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { fadeUp, staggerContainer } from "@/lib/variants";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
  glowColor: "accent" | "gold" | "lavender";
}

const STATS: Stat[] = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Briefcase, glowColor: "accent" },
  { value: 15, suffix: "+", label: "Projects Delivered", icon: FolderOpen, glowColor: "gold" },
  { value: 10, suffix: "+", label: "Happy Clients", icon: Users, glowColor: "lavender" },
  { value: 5, suffix: "/5", label: "Average Rating", icon: Star, glowColor: "gold" },
  { value: 15, suffix: "+", label: "Technologies Mastered", icon: Code2, glowColor: "accent" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;

    let current = 0;
    const duration = 1500;
    const step = 16;
    const increment = target / (duration / step);

    const timer = window.setInterval(() => {
      current += increment;

      if (current >= target) {
        setCount(target);
        window.clearInterval(timer);
        return;
      }

      setCount(Math.floor(current));
    }, step);

    return () => window.clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const colorMap: Record<Stat["glowColor"], string> = {
    accent: "var(--color-accent)",
    gold: "var(--color-gold)",
    lavender: "var(--color-lavender)",
  };

  return (
    <section ref={sectionRef} className="relative px-6 py-20">
      <div className="section-divider mb-20" />

      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-12 flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            By the numbers
          </span>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4 lg:grid-cols-5"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {STATS.map((stat) => {
            const Icon = stat.icon;
            const color = colorMap[stat.glowColor];

            return (
              <motion.div key={stat.label} variants={fadeUp}>
                <GlowCard
                  glowColor={stat.glowColor}
                  className="flex h-full flex-col items-center gap-3 py-8 text-center"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>

                  <div className="font-mono text-4xl font-bold glow-text-accent" style={{ color }}>
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>

                  <p className="text-sm font-medium text-[var(--color-muted)]">{stat.label}</p>
                </GlowCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
