import { z } from "zod";

export const PROJECT_TYPE_OPTIONS = [
  "flutter-app",
  "mvp-development",
  "firebase-integration",
  "api-integration",
  "admin-panel",
  "ui-implementation",
  "other",
] as const;

export const BUDGET_OPTIONS = [
  "under-500",
  "500-1500",
  "1500-5000",
  "5000-plus",
  "discuss",
] as const;

export const PROJECT_TYPE_LABELS: Record<(typeof PROJECT_TYPE_OPTIONS)[number], string> = {
  "flutter-app": "Flutter App Development",
  "mvp-development": "MVP Development",
  "firebase-integration": "Firebase Integration",
  "api-integration": "API Integration",
  "admin-panel": "Admin Panel",
  "ui-implementation": "UI Implementation",
  other: "Other",
};

export const BUDGET_LABELS: Record<(typeof BUDGET_OPTIONS)[number], string> = {
  "under-500": "Under $500",
  "500-1500": "$500 - $1500",
  "1500-5000": "$1500 - $5000",
  "5000-plus": "$5000+",
  discuss: "Discuss",
};

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name too long")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters"),
  email: z.string().trim().email("Please enter a valid email address"),
  projectType: z.enum(PROJECT_TYPE_OPTIONS, {
    error: "Please select a project type",
  }),
  budget: z.enum(BUDGET_OPTIONS).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Message must be at least 20 characters")
    .max(1000, "Message too long (max 1000 characters)"),
});

export const contactRequestSchema = contactSchema.extend({
  company: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type ContactRequestData = z.infer<typeof contactRequestSchema>;

export type ContactApiResponse =
  | { success: true; message: string }
  | { success: false; error: string };
