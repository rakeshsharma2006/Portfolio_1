import {
  Code2,
  Palette,
  ServerCog,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type ServiceAccent = "emerald" | "amber" | "lavender";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: ServiceAccent;
  features: string[];
}

export const SERVICES: Service[] = [
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description:
      "Cross-platform Flutter apps with polished interfaces, secure auth flows and production-ready integrations.",
    icon: Smartphone,
    accent: "emerald",
    features: ["Flutter", "Firebase", "JWT auth", "APK delivery"],
  },
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    description:
      "Modern web apps and APIs built with scalable architecture, clear data flow and reliable deployment paths.",
    icon: Code2,
    accent: "amber",
    features: ["Next.js", "REST APIs", "TypeScript", "Dashboards"],
  },
  {
    id: "backend-integrations",
    title: "Backend Integrations",
    description:
      "Authentication, databases, admin workflows and third-party integrations for real product operations.",
    icon: ServerCog,
    accent: "lavender",
    features: ["Node.js", "SQLite", "Firebase", "Postman"],
  },
  {
    id: "ui-ux-implementation",
    title: "UI/UX Implementation",
    description:
      "Responsive dark interfaces, app screens and admin panels designed for repeated daily use.",
    icon: Palette,
    accent: "emerald",
    features: ["Responsive UI", "Design systems", "Dark themes", "Motion"],
  },
];

export const services = SERVICES;
