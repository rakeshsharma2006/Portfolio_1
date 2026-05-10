"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gamepad2, Rocket, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/variants";

type BuildStatus = "Active" | "Exploring";
type BuildAccent = "emerald" | "amber";

interface BuildItem {
  title: string;
  description: string;
  status: BuildStatus;
  accent: BuildAccent;
  icon: LucideIcon;
}

const BUILD_ITEMS: BuildItem[] = [
  {
    title: "Scalable Mobile Experiences",
    description:
      "Working on production-level Flutter apps with clean architecture and performance-first mindset.",
    status: "Active",
    accent: "emerald",
    icon: Smartphone,
  },
  {
    title: "Gaming-Focused Platforms",
    description:
      "Exploring real-time game mechanics, leaderboard systems and social features for gaming applications.",
    status: "Exploring",
    accent: "amber",
    icon: Gamepad2,
  },
  {
    title: "Startup MVP Systems",
    description:
      "Developing repeatable MVP architecture for rapid startup product launches using Flutter + Firebase stack.",
    status: "Active",
    accent: "emerald",
    icon: Rocket,
  },
];

const LEARNING = ["Next.js", "TypeScript", "Docker", "Supabase"];

const BUILD_COLOR: Record<BuildAccent, string> = {
  emerald: "var(--color-accent)",
  amber: "var(--color-gold)",
};

export function CurrentlyBuilding() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-14 text-center"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            Active Focus
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            What I&apos;m Building{" "}
            <span className="glow-text-accent text-[var(--color-accent)]">Now</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            My current focus and active development
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {BUILD_ITEMS.map((item) => {
            const Icon = item.icon;
            const color = BUILD_COLOR[item.accent];

            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="glass rounded-[var(--radius-card)] p-6 transition-all duration-300 hover:border-[rgba(0,255,170,0.22)] hover:shadow-[0_0_34px_rgba(0,255,170,0.12)]"
                whileHover={{ y: -6 }}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      color,
                      background: `color-mix(in srgb, ${color} 12%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${color} 24%, transparent)`,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <span
                    className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border px-3 py-1 text-xs font-mono font-semibold"
                    style={{
                      color,
                      background: `color-mix(in srgb, ${color} 9%, transparent)`,
                      borderColor: `color-mix(in srgb, ${color} 24%, transparent)`,
                    }}
                  >
                    {item.status === "Active" ? (
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                    ) : null}
                    {item.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--color-text)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-8 rounded-[var(--radius-card)] border border-[rgba(255,200,50,0.18)] bg-[rgba(255,200,50,0.05)] p-5"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="text-sm font-semibold text-[var(--color-text)]">
              Currently Learning:
            </span>
            <div className="flex flex-wrap gap-2">
              {LEARNING.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[var(--radius-pill)] border border-[rgba(255,200,50,0.22)] bg-[rgba(255,200,50,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--color-gold)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
