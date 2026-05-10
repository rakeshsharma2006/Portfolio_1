"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import { TIMELINE_ENTRIES } from "@/data/timeline";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { fadeUp } from "@/lib/variants";

export function ExperienceTimeline() {
  const ref = useRef<HTMLElement>(null);
  const headerInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 35%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id="experience" ref={ref} className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 text-center"
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            Journey
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            My <span className="glow-text-accent text-[var(--color-accent)]">Journey</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            How I got here and what I&apos;ve built along the way
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-[rgba(0,255,170,0.16)] to-transparent md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            className="absolute bottom-0 left-4 top-0 w-px origin-top bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-gold)] to-[var(--color-lavender)] md:left-1/2 md:-translate-x-1/2"
            style={{ scaleY }}
          />

          <div className="space-y-10 md:space-y-12">
            {TIMELINE_ENTRIES.map((entry, index) => (
              <TimelineItem key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
