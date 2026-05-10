"use client";

import type { TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  registration?: UseFormRegisterReturn;
  error?: boolean;
  valid?: boolean;
}

export function FormTextarea({
  registration,
  className,
  error,
  valid,
  ...props
}: FormTextareaProps) {
  return (
    <textarea
      {...registration}
      {...props}
      className={cn(
        "w-full resize-none rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-all duration-200 placeholder:text-[rgba(85,85,112,0.75)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[rgba(0,255,170,0.18)] disabled:cursor-not-allowed disabled:opacity-60",
        error
          ? "border-red-400/60"
          : valid
            ? "border-[rgba(0,255,170,0.42)]"
            : "border-[rgba(255,255,255,0.08)]",
        className
      )}
    />
  );
}
