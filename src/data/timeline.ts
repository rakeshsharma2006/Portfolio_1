export type TimelineAccent = "emerald" | "amber" | "lavender";

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  accent: TimelineAccent;
  featured?: boolean;
  present?: boolean;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "battlenix-gaming-platform",
    year: "2026",
    title: "BattleNix: Gaming Platform",
    role: "Solo Full Stack Developer",
    description:
      "Designed and built a full Flutter gaming and social platform with JWT auth, Firebase real-time, admin dashboard and custom dark UI.",
    tags: ["Flutter", "Firebase", "JWT", "Node.js"],
    accent: "emerald",
    featured: true,
  },
  {
    id: "startup-mvp-specialist",
    year: "2026",
    title: "Startup MVP Specialist",
    role: "Freelance Developer",
    description:
      "Started offering focused MVP development services to founders and small businesses. Shipped multiple mobile app projects.",
    tags: ["Flutter", "REST APIs", "Firebase"],
    accent: "amber",
    present: true,
  },
  {
    id: "deep-flutter-mastery",
    year: "2023",
    title: "Deep Flutter Mastery",
    role: "Self-directed Learning",
    description:
      "Dedicated intensive focus on Flutter architecture patterns, state management, animations and production app development.",
    tags: ["Flutter", "Dart", "Provider", "Riverpod"],
    accent: "lavender",
  },
  {
    id: "backend-auth-systems",
    year: "2023",
    title: "Backend And Auth Systems",
    role: "Self-directed Learning",
    description:
      "Learned JWT authentication, REST API design, Firebase Firestore, role-based access control and secure session management.",
    tags: ["JWT", "Node.js", "REST APIs", "RBAC"],
    accent: "amber",
  },
  {
    id: "started-development-journey",
    year: "2022",
    title: "Started Development Journey",
    role: "Self-taught Developer",
    description:
      "Began programming journey with a focus on mobile development. Built first apps and fell in love with Flutter.",
    tags: ["Flutter", "Dart", "Git"],
    accent: "emerald",
  },
];

export const timeline = TIMELINE_ENTRIES;
