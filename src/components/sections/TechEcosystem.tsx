"use client";

import { motion } from "framer-motion";
import { TechOrb } from "@/components/ui/TechOrb";
import type { TechOrbAccent } from "@/components/ui/TechOrb";
import { PROFILE } from "@/data/profile";
import { fadeUp } from "@/lib/variants";

interface TechItem {
  name: string;
  mark: string;
  category: string;
  accent: TechOrbAccent;
  delay: number;
  duration: number;
  className: string;
}

const TECH_ITEMS: TechItem[] = [
  {
    name: "Flutter",
    mark: "Fl",
    category: "Primary mobile stack",
    accent: "emerald",
    delay: 0,
    duration: 3.4,
    className: "left-[12%] top-[18%]",
  },
  {
    name: "Firebase",
    mark: "Fb",
    category: "Primary backend services",
    accent: "emerald",
    delay: 0.2,
    duration: 3.8,
    className: "right-[14%] top-[20%]",
  },
  {
    name: "Dart",
    mark: "Da",
    category: "Primary language",
    accent: "emerald",
    delay: 0.3,
    duration: 4.2,
    className: "left-[42%] top-[5%]",
  },
  {
    name: "JWT",
    mark: "Jw",
    category: "Authentication",
    accent: "amber",
    delay: 0.4,
    duration: 4.5,
    className: "left-[5%] bottom-[28%]",
  },
  {
    name: "REST APIs",
    mark: "API",
    category: "Backend integration",
    accent: "amber",
    delay: 0.55,
    duration: 5,
    className: "right-[5%] bottom-[30%]",
  },
  {
    name: "SQLite",
    mark: "SQL",
    category: "Local persistence",
    accent: "amber",
    delay: 0.65,
    duration: 4.7,
    className: "left-[37%] bottom-[9%]",
  },
  {
    name: "Node.js",
    mark: "Nd",
    category: "Server runtime",
    accent: "lavender",
    delay: 0.75,
    duration: 5.2,
    className: "right-[29%] top-[43%]",
  },
  {
    name: "Git",
    mark: "Git",
    category: "Version control",
    accent: "lavender",
    delay: 0.85,
    duration: 4.1,
    className: "left-[24%] top-[47%]",
  },
  {
    name: "Figma",
    mark: "Fg",
    category: "UI design",
    accent: "lavender",
    delay: 0.95,
    duration: 5.4,
    className: "right-[38%] bottom-[5%]",
  },
  {
    name: "Postman",
    mark: "Po",
    category: "API testing",
    accent: "lavender",
    delay: 1.05,
    duration: 4.9,
    className: "right-[7%] top-[47%]",
  },
];

export function TechEcosystem() {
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
            Tech Ecosystem
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            My Tech <span className="glow-text-accent text-[var(--color-accent)]">Stack</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            Tools I use daily to build production apps
          </p>
        </motion.div>

        <div className="relative hidden min-h-[560px] rounded-[var(--radius-card)] lg:block">
          <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(0,255,170,0.35)] bg-[rgba(0,255,170,0.07)] shadow-[0_0_70px_rgba(0,255,170,0.18)]">
            <div className="text-center">
              <p className="font-mono text-4xl font-black text-[var(--color-accent)]">
                {PROFILE.initials}
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]">
                {PROFILE.shortName}
              </p>
            </div>
          </div>

          {TECH_ITEMS.map((tech) => (
            <TechOrb
              key={tech.name}
              name={tech.name}
              mark={tech.mark}
              category={tech.category}
              accent={tech.accent}
              delay={tech.delay}
              duration={tech.duration}
              className={`absolute ${tech.className}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:hidden">
          {TECH_ITEMS.map((tech) => (
            <TechOrb
              key={tech.name}
              name={tech.name}
              mark={tech.mark}
              category={tech.category}
              accent={tech.accent}
              delay={tech.delay}
              duration={tech.duration}
            />
          ))}
        </div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
