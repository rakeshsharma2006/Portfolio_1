"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { PROFILE } from "@/data/profile";
import { fadeUp, staggerContainer } from "@/lib/variants";

const ABOUT_PARAGRAPHS = [
  `I'm ${PROFILE.displayName}, a freelance Flutter and Full Stack developer focused on building mobile apps and digital products that actually work. I care deeply about code quality, UI polish, and shipping things that clients are proud of.`,
  "I specialize in Flutter app development, from architecture to animations, Firebase integration to Play Store release. I've built gaming platforms, social apps, and startup MVPs as a solo developer.",
  "Currently available for freelance projects. If you have an idea or need a reliable developer to bring your product to life, let's talk.",
];

export function AboutSummary() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]"
          >
            About Me
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl"
          >
            A Builder Who Cares About{" "}
            <span className="glow-text-accent text-[var(--color-accent)]">the Details</span>
          </motion.h2>

          <div className="mt-6 space-y-4">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <motion.p
                key={paragraph}
                variants={fadeUp}
                className="text-base leading-relaxed text-[var(--color-muted)]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-accent)] transition-all duration-200 hover:bg-[var(--color-accent-dim)] hover:shadow-[0_0_20px_rgba(0,255,170,0.2)]"
            >
              Full Story <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>

        <TerminalCard />
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
