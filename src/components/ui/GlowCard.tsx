"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "accent" | "gold" | "lavender";
  hoverable?: boolean;
}

export function GlowCard({
  children,
  className,
  glowColor = "accent",
  hoverable = true,
}: GlowCardProps) {
  const glowMap = {
    accent: "hover:shadow-[0_0_30px_rgba(0,255,170,0.15)] hover:border-[rgba(0,255,170,0.2)]",
    gold: "hover:shadow-[0_0_30px_rgba(255,200,50,0.15)] hover:border-[rgba(255,200,50,0.2)]",
    lavender: "hover:shadow-[0_0_30px_rgba(139,139,204,0.15)] hover:border-[rgba(139,139,204,0.2)]",
  };

  return (
    <motion.div
      className={cn(
        "glass rounded-[var(--radius-card)] p-6 transition-all duration-300",
        hoverable && glowMap[glowColor],
        className
      )}
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
