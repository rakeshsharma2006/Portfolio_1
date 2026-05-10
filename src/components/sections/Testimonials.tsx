"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TESTIMONIALS } from "@/data/testimonials";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { fadeUp, staggerContainer } from "@/lib/variants";

export function Testimonials() {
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
            Testimonials
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            What Clients <span className="glow-text-accent text-[var(--color-accent)]">Say</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            Feedback from people I&apos;ve worked with
          </p>
        </motion.div>

        <motion.div
          className="hidden grid-cols-3 gap-5 md:grid"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </motion.div>

        <div className="overflow-hidden md:hidden">
          <motion.div
            className="flex gap-4"
            drag="x"
            dragConstraints={{ left: -720, right: 0 }}
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="w-[84vw] shrink-0">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </motion.div>
        </div>

        <p className="mt-5 text-center text-xs text-[var(--color-muted)]">
          * Testimonials shown for demonstration
        </p>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
