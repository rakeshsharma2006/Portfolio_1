"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { fadeUp } from "@/lib/variants";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.article
      variants={fadeUp}
      className="glass relative flex min-h-[300px] flex-col rounded-[var(--radius-card)] p-6 transition-all duration-300 hover:border-[rgba(0,255,170,0.22)] hover:shadow-[0_0_30px_rgba(0,255,170,0.12)]"
      whileHover={{ y: -5 }}
    >
      <Quote
        size={34}
        className="absolute left-5 top-5 opacity-25"
        style={{ color: "var(--color-accent)" }}
      />

      <div className="relative z-10 mt-8 flex gap-1">
        {Array.from({ length: testimonial.rating }, (_, index) => (
          <Star
            key={`${testimonial.id}-star-${index}`}
            size={16}
            fill="var(--color-gold)"
            strokeWidth={1.5}
            style={{ color: "var(--color-gold)" }}
          />
        ))}
      </div>

      <p className="relative z-10 mt-5 flex-1 text-sm italic leading-relaxed text-[var(--color-text)]">
        &quot;{testimonial.quote}&quot;
      </p>

      <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-[var(--color-border)] pt-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(0,255,170,0.24)] bg-[rgba(0,255,170,0.08)] text-sm font-bold text-[var(--color-accent)]">
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--color-text)]">
            {testimonial.author}
          </p>
          <p className="text-xs text-[var(--color-muted)]">{testimonial.role}</p>
        </div>
      </div>
    </motion.article>
  );
}
