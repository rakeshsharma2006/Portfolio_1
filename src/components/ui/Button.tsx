"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit" | "reset";
}

export function Button({
  variant = "primary",
  children,
  className,
  onClick,
  href,
  type = "button",
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3 transition-all duration-200 cursor-pointer select-none";

  const variants = {
    primary: cn(
      "rounded-[var(--radius-btn)]",
      "bg-[var(--color-accent)] text-[#07070F]",
      "hover:shadow-[0_0_24px_rgba(0,255,170,0.5)] hover:brightness-110"
    ),
    ghost: cn(
      "rounded-[var(--radius-btn)]",
      "bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)]",
      "hover:bg-[var(--color-accent-dim)] hover:shadow-[0_0_20px_rgba(0,255,170,0.2)]"
    ),
  };

  const content = (
    <motion.span
      className={cn(baseClasses, variants[variant], className)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
      onClick={onClick}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <button type={type}>{content}</button>;
}
