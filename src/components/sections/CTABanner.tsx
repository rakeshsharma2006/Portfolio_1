"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { ctaScale } from "@/lib/variants";

export function CTABanner() {
  return (
    <section id="contact" className="relative px-6 py-20">
      <motion.div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[var(--radius-card)] border border-[rgba(0,255,170,0.18)] bg-[rgba(13,13,26,0.72)] px-6 py-14 text-center shadow-[0_0_70px_rgba(0,255,170,0.08)] backdrop-blur-xl"
        variants={ctaScale}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,255,170,0.13) 0%, transparent 58%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <AvailabilityBadge status="available" />
          <h2 className="mt-6 text-4xl font-bold text-[var(--color-text)] sm:text-5xl">
            Ready to Build{" "}
            <span className="glow-text-accent text-[var(--color-accent)]">Something?</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            Let&apos;s turn your idea into a real product. Available for freelance projects
            starting immediately.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] bg-[var(--color-accent)] px-8 py-4 text-base font-bold text-[#07070F] transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_30px_rgba(0,255,170,0.45)]"
          >
            Start a Project <ArrowRight size={18} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
