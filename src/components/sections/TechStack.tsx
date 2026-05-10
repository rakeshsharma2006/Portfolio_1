"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerFast, fadeUp } from "@/lib/variants";
import { TechBadge } from "./TechBadge";

interface TechStackProps {
  technologies: string[];
  title?: string;
}

export function TechStack({ technologies, title }: TechStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      {title && (
        <motion.h3
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-sm font-mono tracking-widest uppercase mb-4"
          style={{ color: "var(--color-muted)" }}
        >
          {title}
        </motion.h3>
      )}
      <motion.div
        className="flex flex-wrap gap-2"
        variants={staggerFast}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {technologies.map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
      </motion.div>
    </div>
  );
}
