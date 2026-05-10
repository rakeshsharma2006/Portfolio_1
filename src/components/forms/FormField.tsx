"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  valid?: boolean;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  error,
  valid = false,
  required = false,
  children,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="block text-xs font-mono uppercase tracking-[0.16em] text-[var(--color-muted)]"
        >
          {label}
          {required ? <span className="ml-1 text-[var(--color-accent)]">*</span> : null}
        </label>
        {valid ? (
          <CheckCircle2 size={15} aria-hidden="true" className="text-[var(--color-accent)]" />
        ) : null}
      </div>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={errorId}
            className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
          >
            <XCircle size={13} aria-hidden="true" />
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
