"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SERVICES } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { fadeUp, staggerContainer } from "@/lib/variants";

export function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-14 text-center"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[var(--color-muted)]">
            Services
          </span>
          <h2 className="mt-5 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            What I <span className="glow-text-accent text-[var(--color-accent)]">Build</span>
          </h2>
          <p className="mt-3 text-base text-[var(--color-muted)]">
            Services I offer to startups, businesses and founders
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>

      <div className="section-divider mt-24" />
    </section>
  );
}
