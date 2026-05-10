"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GitCommit, GitFork, Radio } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/variants";

const CONTRIBUTION_PATTERN = Array.from({ length: 98 }, (_, index) => {
  const value = (index * 7 + Math.floor(index / 4) * 3) % 10;
  return value > 7 ? 3 : value > 4 ? 2 : value > 1 ? 1 : 0;
});

const LANGUAGES = [
  { name: "Dart", value: 65, color: "var(--color-accent)" },
  { name: "JavaScript", value: 15, color: "var(--color-gold)" },
  { name: "TypeScript", value: 12, color: "var(--color-lavender)" },
  { name: "Other", value: 8, color: "rgba(232,232,240,0.35)" },
];

const LEARNING_TAGS = ["Next.js", "TypeScript", "Docker", "Supabase"];

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let current = 0;
    const step = value / 50;
    const timer = window.setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        window.clearInterval(timer);
        return;
      }
      setCount(Math.floor(current));
    }, 24);

    return () => window.clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function GitHubActivity() {
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-14 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            Code Activity
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            Code <span className="glow-text-accent text-[var(--color-accent)]">Activity</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            My development rhythm and open source work
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.article variants={fadeUp} className="glass rounded-[var(--radius-card)] p-6 lg:col-span-2">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-[var(--color-text)]">Contribution Graph</h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">2026 Contributions</p>
              </div>
              <span className="rounded-[var(--radius-pill)] border border-[rgba(0,255,170,0.22)] bg-[rgba(0,255,170,0.08)] px-3 py-1 text-xs font-mono text-[var(--color-accent)]">
                simulated
              </span>
            </div>

            <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1">
              {CONTRIBUTION_PATTERN.map((level, index) => (
                <span
                  key={`contribution-${index}`}
                  className="aspect-square rounded-[3px] border border-white/[0.03]"
                  style={{
                    background:
                      level === 0
                        ? "rgba(255,255,255,0.035)"
                        : `rgba(0,255,170,${0.14 + level * 0.17})`,
                  }}
                />
              ))}
            </div>

            <p className="mt-5 text-xs font-mono text-[var(--color-muted)]">
              Live data integration coming soon
            </p>
          </motion.article>

          <motion.article variants={fadeUp} className="glass rounded-[var(--radius-card)] p-6">
            <h3 className="font-bold text-[var(--color-text)]">Top Languages</h3>
            <div className="mt-6 space-y-4">
              {LANGUAGES.map((language) => (
                <div key={language.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-[var(--color-muted)]">{language.name}</span>
                    <span className="font-mono text-[var(--color-text)]">{language.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.04]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: language.color }}
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${language.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article variants={fadeUp} className="glass rounded-[var(--radius-card)] p-6">
            <h3 className="font-bold text-[var(--color-text)]">Coding Stats</h3>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white/[0.03] p-3">
                <GitCommit size={18} className="text-[var(--color-accent)]" />
                <span className="font-mono text-lg font-bold text-[var(--color-text)]">
                  <CountUp value={200} suffix="+" />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white/[0.03] p-3">
                <GitFork size={18} className="text-[var(--color-gold)]" />
                <span className="font-mono text-lg font-bold text-[var(--color-text)]">
                  <CountUp value={10} suffix="+" />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white/[0.03] p-3">
                <Radio size={18} className="text-[var(--color-lavender)]" />
                <span className="font-mono text-sm font-bold text-[var(--color-accent)]">Active</span>
              </div>
            </div>
          </motion.article>

          <motion.article variants={fadeUp} className="glass rounded-[var(--radius-card)] p-6 lg:col-span-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  Exploring
                </p>
                <h3 className="mt-2 font-bold text-[var(--color-text)]">Currently Learning</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {LEARNING_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[var(--radius-pill)] border border-[rgba(255,200,50,0.22)] bg-[rgba(255,200,50,0.08)] px-3 py-1.5 text-xs font-semibold text-[var(--color-gold)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </motion.div>

        <p className="mt-6 text-center text-xs font-mono text-[var(--color-muted)]">
          GitHub integration ready for live data connection
        </p>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
