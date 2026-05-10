"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

type ActionVariant = "apk" | "demo" | "github" | "primary" | "ghost";

interface ActionButtonProps {
  variant: ActionVariant;
  href: string;
  label?: string;
  className?: string;
}

const VARIANT_CONFIG: Record<
  ActionVariant,
  {
    icon: React.ElementType;
    defaultLabel: string;
    style: string;
    hoverShadow: string;
  }
> = {
  apk: {
    icon: Download,
    defaultLabel: "Download APK",
    style:
      "bg-[var(--color-accent)] text-[#07070F] font-bold",
    hoverShadow: "0 0 24px rgba(0,255,170,0.5)",
  },
  demo: {
    icon: ExternalLink,
    defaultLabel: "Live Demo",
    style:
      "bg-transparent text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-border-accent)]",
    hoverShadow: "0 0 16px rgba(0,255,170,0.15)",
  },
  github: {
    icon: Github,
    defaultLabel: "GitHub",
    style:
      "bg-transparent text-[var(--color-muted)] border border-[var(--color-border)] hover:text-[var(--color-text)] hover:border-[var(--color-border-accent)]",
    hoverShadow: "0 0 14px rgba(0,255,170,0.12)",
  },
  primary: {
    icon: ExternalLink,
    defaultLabel: "View Project",
    style: "bg-[var(--color-accent)] text-[#07070F] font-bold",
    hoverShadow: "0 0 24px rgba(0,255,170,0.5)",
  },
  ghost: {
    icon: ExternalLink,
    defaultLabel: "View",
    style:
      "bg-transparent text-[var(--color-accent)] border border-[var(--color-accent)]",
    hoverShadow: "0 0 20px rgba(0,255,170,0.2)",
  },
};

export function ActionButton({
  variant,
  href,
  label,
  className,
}: ActionButtonProps) {
  const cfg = VARIANT_CONFIG[variant];
  const Icon = cfg.icon;
  const text = label ?? cfg.defaultLabel;

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-btn)]",
        "text-sm font-semibold transition-all duration-200 cursor-pointer select-none",
        cfg.style,
        className
      )}
      whileHover={{ scale: 1.03, boxShadow: cfg.hoverShadow }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
    >
      <Icon size={15} />
      {text}
    </motion.a>
  );
}
