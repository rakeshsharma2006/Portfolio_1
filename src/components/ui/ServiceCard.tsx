"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { fadeUp } from "@/lib/variants";

interface ServiceCardProps {
  service: Service;
}

const SERVICE_COLOR: Record<Service["accent"], string> = {
  emerald: "var(--color-accent)",
  amber: "var(--color-gold)",
  lavender: "var(--color-lavender)",
};

const SERVICE_SHADOW: Record<Service["accent"], string> = {
  emerald: "0 0 34px rgba(0,255,170,0.16)",
  amber: "0 0 34px rgba(255,200,50,0.14)",
  lavender: "0 0 34px rgba(139,139,204,0.16)",
};

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;
  const color = SERVICE_COLOR[service.accent];

  return (
    <motion.article
      variants={fadeUp}
      className="group glass flex min-h-[280px] flex-col rounded-[var(--radius-card)] p-6 transition-colors duration-300"
      whileHover={{
        y: -8,
        boxShadow: SERVICE_SHADOW[service.accent],
        borderColor: color,
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div
        className="mb-6 flex h-12 w-12 items-center justify-center rounded-full"
        style={{
          background: `color-mix(in srgb, ${color} 14%, transparent)`,
          border: `1px solid color-mix(in srgb, ${color} 28%, transparent)`,
        }}
      >
        <Icon size={22} style={{ color }} />
      </div>

      <h3 className="text-lg font-bold leading-snug text-[var(--color-text)]">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
        {service.description}
      </p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-xs font-semibold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
          style={{ color }}
        >
          Learn More <ArrowRight size={14} />
        </Link>
        <span
          className="h-px w-0 rounded-full transition-all duration-300 group-hover:w-24"
          style={{ background: color }}
        />
      </div>
    </motion.article>
  );
}
