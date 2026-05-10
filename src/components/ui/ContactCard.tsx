"use client";

import { motion } from "framer-motion";
import { Copy, ExternalLink } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

export type ContactCardAccent = "emerald" | "amber" | "lavender";

interface ContactIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

interface ContactCardProps {
  icon: ComponentType<ContactIconProps>;
  label: string;
  value: string;
  accent: ContactCardAccent;
  href?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}

const CONTACT_COLOR: Record<ContactCardAccent, string> = {
  emerald: "var(--color-accent)",
  amber: "var(--color-gold)",
  lavender: "var(--color-lavender)",
};

const CONTACT_SHADOW: Record<ContactCardAccent, string> = {
  emerald: "0 0 26px rgba(0,255,170,0.14)",
  amber: "0 0 26px rgba(255,200,50,0.12)",
  lavender: "0 0 26px rgba(139,139,204,0.14)",
};

export function ContactCard({
  icon: Icon,
  label,
  value,
  accent,
  href,
  actionLabel,
  onAction,
  children,
}: ContactCardProps) {
  const color = CONTACT_COLOR[accent];
  const hasAction = Boolean(href || onAction);

  const actionContent = (
    <>
      {onAction ? <Copy size={14} /> : <ExternalLink size={14} />}
      <span>{actionLabel ?? (onAction ? "Copy" : "Open")}</span>
    </>
  );

  return (
    <motion.article
      className="glass flex items-center gap-4 rounded-[var(--radius-card)] p-4 transition-colors duration-300"
      whileHover={{ y: -4, boxShadow: CONTACT_SHADOW[accent], borderColor: color }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{
          color,
          background: `color-mix(in srgb, ${color} 12%, transparent)`,
          border: `1px solid color-mix(in srgb, ${color} 24%, transparent)`,
        }}
      >
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--color-muted)]">
          {label}
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-[var(--color-text)]">
          {value}
        </p>
        {children}
      </div>

      {hasAction ? (
        href ? (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
            )}
          >
            {actionContent}
          </a>
        ) : (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-semibold text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            {actionContent}
          </button>
        )
      ) : null}
    </motion.article>
  );
}
