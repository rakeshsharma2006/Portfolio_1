"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GlowCard } from "@/components/ui/GlowCard";
import { staggerContainer, fadeUp } from "@/lib/variants";
import { Briefcase, FolderOpen, Users, Star } from "lucide-react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
  glowColor: "accent" | "gold" | "lavender";
}

const STATS: Stat[] = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Briefcase, glowColor: "accent" },
  { value: 15, suffix: "+", label: "Projects Delivered", icon: FolderOpen, glowColor: "gold" },
  { value: 10, suffix: "+", label: "Happy Clients", icon: Users, glowColor: "lavender" },
  { value: 5, suffix: "★", label: "Average Rating", icon: Star, glowColor: "gold" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const colorMap = {
    accent: "var(--color-accent)",
    gold: "var(--color-gold)",
    lavender: "var(--color-lavender)",
  };

  return (
    <section ref={sectionRef} className="relative px-6 py-20">
      <div className="section-divider mb-20" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span
            className="text-xs font-mono tracking-widest uppercase px-4 py-1.5 rounded-full border border-[var(--color-border)] text-[var(--color-muted)]"
          >
            By the numbers
          </span>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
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
                  className="flex flex-col items-center text-center gap-3 py-8"
                >
                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>

                  {/* Number */}
                  <div
                    className="text-4xl font-bold font-mono glow-text-accent"
                    style={{ color }}
                  >
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>

                  {/* Label */}
                  <p className="text-sm font-medium" style={{ color: "var(--color-muted)" }}>
                    {stat.label}
                  </p>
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
