"use client";

import type { SelectHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

interface SelectOption {
  label: string;
  value: string;
}

interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  registration?: UseFormRegisterReturn;
  error?: boolean;
  valid?: boolean;
}

export function FormSelect({
  options,
  registration,
  className,
  error,
  valid,
  children,
  ...props
}: FormSelectProps) {
  return (
    <select
      {...registration}
      {...props}
      className={cn(
        "w-full rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-all duration-200 focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[rgba(0,255,170,0.18)] disabled:cursor-not-allowed disabled:opacity-60",
        error
          ? "border-red-400/60"
          : valid
            ? "border-[rgba(0,255,170,0.42)]"
            : "border-[rgba(255,255,255,0.08)]",
        className
      )}
    >
      {children}
      {options.map((option) => (
        <option key={option.value} value={option.value} className="bg-[var(--color-surface)]">
          {option.label}
        </option>
      ))}
    </select>
  );
}
