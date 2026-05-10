"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { PROFILE } from "@/data/profile";
import { downloadFile } from "@/lib/utils/download";
import { trackEvent } from "@/lib/utils/analytics";
import { cn } from "@/lib/utils";

type ResumeState = "idle" | "downloading" | "done";

const RESUME_URL = "/resume/rakesh-sharma-resume.pdf";
const RESUME_FILENAME = `${PROFILE.displayName.replaceAll(" ", "_")}_Resume.pdf`;

interface ResumeButtonProps {
  className?: string;
  compact?: boolean;
}

export function ResumeButton({ className, compact = false }: ResumeButtonProps) {
  const [state, setState] = useState<ResumeState>("idle");
  const { toast } = useToast();

  useEffect(() => {
    if (state !== "done") return;
    const timer = window.setTimeout(() => setState("idle"), 3000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const handleDownload = async () => {
    if (state === "downloading") return;

    setState("downloading");

    try {
      await downloadFile({ url: RESUME_URL, filename: RESUME_FILENAME });
      trackEvent("resume_download");
      console.log("resume_download", { filename: RESUME_FILENAME });
      setState("done");
      toast({ title: "Resume downloaded", variant: "success" });
    } catch {
      setState("idle");
      toast({
        title: "Resume updating soon!",
        description: "Add rakesh-sharma-resume.pdf to public/resume before deploy.",
        variant: "warning",
      });
    }
  };

  const Icon = state === "downloading" ? Loader2 : state === "done" ? CheckCircle2 : Download;
  const label =
    state === "downloading" ? "Preparing..." : state === "done" ? "Downloaded!" : "Download Resume";

  return (
    <motion.button
      type="button"
      onClick={handleDownload}
      disabled={state === "downloading"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] border border-[var(--color-border-accent)] bg-[rgba(0,255,170,0.08)] font-semibold text-[var(--color-accent)] transition-all duration-200 hover:bg-[rgba(0,255,170,0.13)] hover:shadow-[0_0_22px_rgba(0,255,170,0.22)] disabled:cursor-wait disabled:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-accent)]",
        compact ? "px-3 py-2 text-xs" : "px-6 py-3 text-sm",
        className
      )}
      whileHover={{ y: state === "downloading" ? 0 : -2, scale: state === "downloading" ? 1 : 1.03 }}
      whileTap={{ scale: state === "downloading" ? 1 : 0.97 }}
    >
      <Icon size={compact ? 15 : 16} className={state === "downloading" ? "animate-spin" : undefined} />
      {label}
    </motion.button>
  );
}
