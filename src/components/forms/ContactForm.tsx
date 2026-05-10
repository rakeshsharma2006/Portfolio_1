"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { FormField } from "@/components/forms/FormField";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { SubmitButton, type SubmitState } from "@/components/forms/SubmitButton";
import { useToast } from "@/components/ui/Toast";
import {
  BUDGET_LABELS,
  BUDGET_OPTIONS,
  contactRequestSchema,
  PROJECT_TYPE_LABELS,
  PROJECT_TYPE_OPTIONS,
  type ContactApiResponse,
  type ContactRequestData,
} from "@/lib/validations/contact";
import { trackEvent } from "@/lib/utils/analytics";
import { cn } from "@/lib/utils";

const MESSAGE_LIMIT = 1000;

const DEFAULT_VALUES: ContactRequestData = {
  name: "",
  email: "",
  projectType: "flutter-app",
  budget: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [successEmail, setSuccessEmail] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const projectOptions = useMemo(
    () =>
      PROJECT_TYPE_OPTIONS.map((value) => ({
        value,
        label: PROJECT_TYPE_LABELS[value],
      })),
    []
  );

  const budgetOptions = useMemo(
    () =>
      BUDGET_OPTIONS.map((value) => ({
        value,
        label: BUDGET_LABELS[value],
      })),
    []
  );

  const {
    register,
    handleSubmit,
    control,
    setFocus,
    reset,
    formState: { errors, touchedFields, isSubmitting, isSubmitted },
  } = useForm<ContactRequestData>({
    resolver: zodResolver(contactRequestSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_VALUES,
  });

  const message = useWatch({ control, name: "message" }) || "";

  useEffect(() => {
    setFocus("name");
  }, [setFocus]);

  useEffect(() => {
    if (!isSubmitted) return;

    const firstErrorName = Object.keys(errors)[0] as keyof ContactRequestData | undefined;
    if (!firstErrorName) return;

    const element = document.querySelector<HTMLElement>(`[name="${firstErrorName}"]`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
    element?.focus();
  }, [errors, isSubmitted]);

  useEffect(() => {
    if (submitState !== "error" && submitState !== "rate-limited") return;

    const timer = window.setTimeout(() => setSubmitState("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [submitState]);

  useEffect(() => {
    if (submitState !== "success") return;
    successRef.current?.focus();
  }, [submitState]);

  const onSubmit = async (data: ContactRequestData) => {
    setSubmitState("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        const rateLimited = response.status === 429;
        setSubmitState(rateLimited ? "rate-limited" : "error");
        toast({
          title: rateLimited ? "Too many requests" : "Message not sent",
          description: result.success ? "Please try again." : result.error,
          variant: rateLimited ? "warning" : "error",
          duration: 5000,
        });
        return;
      }

      setSuccessEmail(data.email);
      setSubmitState("success");
      reset(DEFAULT_VALUES);
      trackEvent("contact_form_submit", { projectType: data.projectType });
      toast({
        title: "Message sent",
        description: result.message,
        variant: "success",
      });
    } catch {
      setSubmitState("error");
      toast({
        title: "Network error",
        description: "Could not reach the contact API. Please try again.",
        variant: "error",
        duration: 5000,
      });
    }
  };

  if (submitState === "success") {
    return (
      <motion.div
        ref={successRef}
        tabIndex={-1}
        className="glass relative overflow-hidden rounded-[var(--radius-card)] p-8 text-center outline-none"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 16 }, (_, index) => (
            <motion.span
              key={`particle-${index}`}
              className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
              initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
              animate={{
                x: Math.cos(index) * (70 + index * 5),
                y: Math.sin(index) * (70 + index * 5),
                opacity: 0,
                scale: 0,
              }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          ))}
        </div>

        <motion.div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(0,255,170,0.28)] bg-[rgba(0,255,170,0.1)]"
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <CheckCircle2 size={34} className="text-[var(--color-accent)]" />
        </motion.div>
        <h2 className="mt-6 text-2xl font-bold text-[var(--color-text)]">
          Message received!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
          I&apos;ll reply to <span className="text-[var(--color-accent)]">{successEmail}</span>{" "}
          within 24 hours.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center justify-center rounded-[var(--radius-btn)] bg-[var(--color-accent)] px-6 py-3 text-sm font-bold text-[#07070F] transition-all hover:brightness-110"
        >
          Back to Home
        </Link>
      </motion.div>
    );
  }

  const fieldState = (name: keyof ContactRequestData) => ({
    error: errors[name]?.message,
    valid: Boolean(touchedFields[name] && !errors[name]),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <FormField id="name" label="Name" required {...fieldState("name")}>
        <input
          id="name"
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          placeholder="Your name"
          disabled={isSubmitting}
          className={cn(
            "w-full rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-all duration-200 placeholder:text-[rgba(85,85,112,0.75)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[rgba(0,255,170,0.18)] disabled:cursor-not-allowed disabled:opacity-60",
            errors.name
              ? "border-red-400/60"
              : touchedFields.name
                ? "border-[rgba(0,255,170,0.42)]"
                : "border-[rgba(255,255,255,0.08)]"
          )}
          {...register("name")}
        />
      </FormField>

      <FormField id="email" label="Email" required {...fieldState("email")}>
        <input
          id="email"
          type="email"
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          placeholder="you@example.com"
          disabled={isSubmitting}
          className={cn(
            "w-full rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-all duration-200 placeholder:text-[rgba(85,85,112,0.75)] focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[rgba(0,255,170,0.18)] disabled:cursor-not-allowed disabled:opacity-60",
            errors.email
              ? "border-red-400/60"
              : touchedFields.email
                ? "border-[rgba(0,255,170,0.42)]"
                : "border-[rgba(255,255,255,0.08)]"
          )}
          {...register("email")}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="projectType" label="Project Type" required {...fieldState("projectType")}>
          <FormSelect
            id="projectType"
            aria-required="true"
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "projectType-error" : undefined}
            disabled={isSubmitting}
            registration={register("projectType")}
            options={projectOptions}
            error={Boolean(errors.projectType)}
            valid={Boolean(touchedFields.projectType && !errors.projectType)}
          />
        </FormField>

        <FormField id="budget" label="Budget Range" {...fieldState("budget")}>
          <FormSelect
            id="budget"
            disabled={isSubmitting}
            registration={register("budget")}
            options={budgetOptions}
            error={Boolean(errors.budget)}
            valid={Boolean(touchedFields.budget && !errors.budget)}
          >
            <option value="" className="bg-[var(--color-surface)]">
              Optional
            </option>
          </FormSelect>
        </FormField>
      </div>

      <FormField id="message" label="Message" required {...fieldState("message")}>
        <FormTextarea
          id="message"
          rows={5}
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error message-counter" : "message-counter"}
          placeholder="Tell me about the product, timeline and what you need built."
          disabled={isSubmitting}
          registration={register("message")}
          error={Boolean(errors.message)}
          valid={Boolean(touchedFields.message && !errors.message)}
        />
        <p
          id="message-counter"
          className={cn(
            "mt-2 text-right text-xs font-mono",
            message.length > MESSAGE_LIMIT ? "text-red-300" : "text-[var(--color-muted)]"
          )}
        >
          {message.length}/{MESSAGE_LIMIT}
        </p>
      </FormField>

      <SubmitButton state={submitState} disabled={isSubmitting} />
    </form>
  );
}
