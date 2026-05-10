"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { fadeUp, staggerFast } from "@/lib/variants";

interface FeatureListProps {
  features: string[];
}

export function FeatureList({ features }: FeatureListProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={staggerFast}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {features.map((feature, idx) => (
        <motion.div
          key={idx}
          variants={fadeUp}
          className="flex items-start gap-4 p-5 rounded-xl glass border border-white/5 border-l-[var(--color-accent)]/50"
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[var(--color-accent)]" />
          <p className="text-sm font-medium text-[var(--color-text)] leading-relaxed">
            {feature}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
