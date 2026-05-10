"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type SubmitState = "idle" | "loading" | "success" | "error" | "rate-limited";

interface SubmitButtonProps {
  state: SubmitState;
  disabled?: boolean;
}

const STATE_CONFIG: Record<
  SubmitState,
  {
    label: string;
    icon: typeof ArrowRight;
    className: string;
  }
> = {
  idle: {
    label: "Send Message",
    icon: ArrowRight,
    className: "bg-[var(--color-accent)] text-[#07070F] hover:shadow-[0_0_28px_rgba(0,255,170,0.42)]",
  },
  loading: {
    label: "Sending...",
    icon: Loader2,
    className: "bg-[var(--color-accent)] text-[#07070F] opacity-80",
  },
  success: {
    label: "Message Sent!",
    icon: CheckCircle2,
    className: "bg-[var(--color-accent)] text-[#07070F]",
  },
  error: {
    label: "Try Again",
    icon: XCircle,
    className: "bg-red-400/15 text-red-200 border border-red-400/30",
  },
  "rate-limited": {
    label: "Try Later",
    icon: XCircle,
    className: "bg-[rgba(255,200,50,0.12)] text-[var(--color-gold)] border border-[rgba(255,200,50,0.3)]",
  },
};

export function SubmitButton({ state, disabled }: SubmitButtonProps) {
  const config = STATE_CONFIG[state];
  const Icon = config.icon;
  const loading = state === "loading";

  return (
    <motion.button
      type="submit"
      disabled={disabled || loading}
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] px-6 py-4 text-sm font-bold transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
        config.className
      )}
      whileHover={{ scale: disabled || loading ? 1 : 1.015 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      aria-live="polite"
    >
      <Icon size={16} className={loading ? "animate-spin" : undefined} />
      {config.label}
    </motion.button>
  );
}
