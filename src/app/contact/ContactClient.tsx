"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Clock, Mail, MessageCircle } from "lucide-react";
import { Github as SocialGithub, Linkedin } from "@/components/ui/SocialIcons";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { ContactCard } from "@/components/ui/ContactCard";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageTransition } from "@/components/ui/PageTransition";
import { useToast } from "@/components/ui/Toast";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/variants";

const EMAIL = PROFILE.email;

const FAQS = [
  {
    question: "How long does a Flutter app take?",
    answer: "A typical MVP takes 3-6 weeks depending on complexity.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. I work remotely with clients worldwide.",
  },
  {
    question: "What's your preferred communication?",
    answer: "Telegram or email. I respond within 24 hours.",
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.githubUrl, icon: SocialGithub },
  { label: "LinkedIn", href: PROFILE.linkedinUrl, icon: Linkedin },
  { label: "Telegram", href: PROFILE.telegramUrl, icon: MessageCircle },
];

function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!copied) {
    throw new Error("Copy failed");
  }
}

export function ContactClient() {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.question ?? null);
  const { toast } = useToast();

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        fallbackCopy(EMAIL);
      }
      toast({ title: "Copied!", description: EMAIL, variant: "success" });
    } catch {
      toast({ title: "Could not copy email", variant: "error" });
    }
  };

  return (
    <PageTransition>
      <motion.div
        className="min-h-screen px-6 pb-20 pt-32"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div variants={staggerContainer} className="space-y-6">
            <motion.div variants={fadeUp}>
              <AvailabilityBadge status="available" />
              <h1 className="mt-6 text-5xl font-bold leading-tight text-[var(--color-text)] sm:text-6xl">
                Let&apos;s Work{" "}
                <span className="glow-text-accent text-[var(--color-accent)]">Together</span>
              </h1>
              <p className="mt-4 max-w-xl text-lg text-[var(--color-muted)]">
                Have a project? Let&apos;s build it.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              <ContactCard
                icon={Mail}
                label="Email"
                value={EMAIL}
                accent="emerald"
                actionLabel="Copy"
                onAction={copyEmail}
              />
              <ContactCard
                icon={MessageCircle}
                label="Telegram"
                value={PROFILE.telegramHandle}
                accent="amber"
                href={PROFILE.telegramUrl}
              />
              <ContactCard
                icon={SocialGithub}
                label="GitHub"
                value={`github.com/${PROFILE.githubHandle}`}
                accent="lavender"
                href={PROFILE.githubUrl}
              />
              <ContactCard
                icon={Clock}
                label="Response Time"
                value="Usually within 24 hours"
                accent="emerald"
              />
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[rgba(13,13,26,0.5)] text-[var(--color-muted)] transition-colors hover:border-[rgba(0,255,170,0.28)] hover:text-[var(--color-accent)]"
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
              <p className="text-sm text-[var(--color-muted)]">
                Available: Mon-Sat, 10:00 AM - 8:00 PM IST
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="glass rounded-[var(--radius-card)] p-6 sm:p-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text)]">Send a Message</h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                I&apos;ll get back to you within 24 hours.
              </p>
            </div>
            <div className="mt-8">
              <ContactForm />
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mx-auto mt-10 max-w-6xl rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[rgba(13,13,26,0.5)] p-5"
        >
          <div className="grid gap-3 md:grid-cols-3">
            {FAQS.map((faq) => {
              const open = openFaq === faq.question;
              return (
                <div key={faq.question} className="rounded-xl border border-[var(--color-border)] bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : faq.question)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[var(--color-text)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={16}
                      className={cn(
                        "shrink-0 text-[var(--color-accent)] transition-transform",
                        open && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden px-4 pb-4 text-sm leading-relaxed text-[var(--color-muted)]"
                      >
                        {faq.answer}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </PageTransition>
  );
}
