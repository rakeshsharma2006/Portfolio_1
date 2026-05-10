"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, Rocket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { GlowCard } from "@/components/ui/GlowCard";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { Skills } from "@/components/sections/Skills";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { CTABanner } from "@/components/sections/CTABanner";
import { PROFILE } from "@/data/profile";
import { fadeUp, staggerContainer } from "@/lib/variants";

interface PhilosophyCard {
  title: string;
  text: string;
  icon: LucideIcon;
  color: "accent" | "gold" | "lavender";
}

const STORY_PARAGRAPHS = [
  `I'm ${PROFILE.displayName} - a self-taught Flutter and Full Stack developer with a passion for building things that are both technically solid and visually polished.`,
  "I started my development journey in 2022, diving deep into Flutter and mobile development. What began as curiosity turned into a serious craft. I spent months mastering Flutter architecture, state management, animations, and production app release workflows.",
  "In 2026, I built BattleNix - a full-featured gaming and social platform with JWT authentication, Firebase real-time integration, and a custom admin dashboard. This project became the proof of everything I'd learned.",
  "Today I work as an independent developer, taking on freelance projects for startups and founders who need reliable, fast, high-quality mobile development.",
];

const PHILOSOPHY: PhilosophyCard[] = [
  {
    title: "Code Quality First",
    text:
      "I write clean, maintainable code. Not just code that works, but code that the next developer or future me will understand.",
    icon: Code2,
    color: "accent",
  },
  {
    title: "Ship, Then Improve",
    text:
      "I believe in getting real products in users' hands fast. Perfect is the enemy of shipped.",
    icon: Rocket,
    color: "gold",
  },
  {
    title: "Client Focus",
    text:
      "I treat every project as if it's my own product. Clear communication, honest timelines, and no surprises.",
    icon: Users,
    color: "lavender",
  },
];

const OPEN_TO = [
  "Freelance Flutter projects",
  "Startup MVP development",
  "Long-term product partnerships",
  "Firebase + API integration work",
  "Remote-first collaborations",
];

const COLOR_MAP: Record<PhilosophyCard["color"], string> = {
  accent: "var(--color-accent)",
  gold: "var(--color-gold)",
  lavender: "var(--color-lavender)",
};

export function AboutClient() {
  return (
    <>
      <motion.section
        className="relative overflow-hidden px-6 pb-20 pt-32"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 20%, rgba(0,255,170,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <motion.div variants={fadeUp}>
              <AvailabilityBadge status="available" />
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-5xl font-bold leading-tight text-[var(--color-text)] sm:text-6xl"
            >
              About <span className="glow-text-accent text-[var(--color-accent)]">Me</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-lg text-[var(--color-muted)]"
            >
              Freelance Flutter & Full Stack Developer
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="mx-auto flex h-56 w-56 items-center justify-center rounded-full border border-[rgba(0,255,170,0.35)] bg-[rgba(0,255,170,0.07)] shadow-[0_0_80px_rgba(0,255,170,0.18)] lg:mx-0 lg:justify-self-end"
          >
            <span className="font-mono text-6xl font-black text-[var(--color-accent)]">
              {PROFILE.initials}
            </span>
          </motion.div>
        </div>
      </motion.section>

      <section className="relative px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]"
            >
              Story
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl"
            >
              Built Through <span className="text-[var(--color-accent)]">Practice</span>
            </motion.h2>
            <div className="mt-6 space-y-4">
              {STORY_PARAGRAPHS.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  variants={fadeUp}
                  className="text-base leading-relaxed text-[var(--color-muted)]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <TerminalCard />
        </div>

        <div className="section-divider mt-24" />
      </section>

      <section className="relative px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="mb-12 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
              Philosophy
            </span>
            <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
              How I Approach <span className="text-[var(--color-accent)]">Work</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {PHILOSOPHY.map((item) => {
              const Icon = item.icon;
              const color = COLOR_MAP[item.color];

              return (
                <motion.div key={item.title} variants={fadeUp}>
                  <GlowCard glowColor={item.color} className="h-full">
                    <div
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        color,
                        background: `${color}15`,
                        border: `1px solid ${color}28`,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--color-text)]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                      {item.text}
                    </p>
                  </GlowCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <div className="section-divider mt-24" />
      </section>

      <Skills />
      <ExperienceTimeline />

      <section className="relative px-6 py-20">
        <motion.div
          className="mx-auto max-w-4xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={fadeUp} className="text-center">
            <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
              Fit
            </span>
            <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
              What I&apos;m <span className="text-[var(--color-accent)]">Open To</span>
            </h2>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 grid gap-3 sm:grid-cols-2">
            {OPEN_TO.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[rgba(13,13,26,0.5)] p-4"
              >
                <CheckCircle2 size={18} className="shrink-0 text-[var(--color-accent)]" />
                <span className="text-sm font-medium text-[var(--color-text)]">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <CTABanner />
    </>
  );
}
