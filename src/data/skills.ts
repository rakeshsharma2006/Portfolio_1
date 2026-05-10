export type SkillLevel = "Expert" | "Advanced" | "Intermediate" | "Learning";

export type SkillCategoryId =
  | "mobile"
  | "frontend"
  | "backend"
  | "database"
  | "tools"
  | "learning";

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
  category: SkillCategoryId;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  title: string;
  skills: Skill[];
}

export const SKILL_LEVEL_META: Record<
  SkillLevel,
  { value: number; description: string }
> = {
  Expert: {
    value: 95,
    description: "Production-level confidence",
  },
  Advanced: {
    value: 84,
    description: "Strong working knowledge",
  },
  Intermediate: {
    value: 68,
    description: "Solid practical experience",
  },
  Learning: {
    value: 42,
    description: "Actively improving",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "mobile",
    label: "Mobile",
    title: "Mobile App Development",
    skills: [
      {
        id: "flutter",
        name: "Flutter",
        level: "Expert",
        category: "mobile",
      },
      {
        id: "dart",
        name: "Dart",
        level: "Expert",
        category: "mobile",
      },
      {
        id: "android-apk",
        name: "Android APK Builds",
        level: "Advanced",
        category: "mobile",
      },
      {
        id: "responsive-mobile-ui",
        name: "Responsive Mobile UI",
        level: "Expert",
        category: "mobile",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    title: "Frontend Engineering",
    skills: [
      {
        id: "nextjs",
        name: "Next.js",
        level: "Advanced",
        category: "frontend",
      },
      {
        id: "typescript",
        name: "TypeScript",
        level: "Advanced",
        category: "frontend",
      },
      {
        id: "tailwind-css",
        name: "Tailwind CSS",
        level: "Advanced",
        category: "frontend",
      },
      {
        id: "framer-motion",
        name: "Framer Motion",
        level: "Intermediate",
        category: "frontend",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    title: "Backend Systems",
    skills: [
      {
        id: "nodejs",
        name: "Node.js",
        level: "Advanced",
        category: "backend",
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        level: "Advanced",
        category: "backend",
      },
      {
        id: "jwt-authentication",
        name: "JWT Authentication",
        level: "Advanced",
        category: "backend",
      },
      {
        id: "admin-workflows",
        name: "Admin Workflows",
        level: "Advanced",
        category: "backend",
      },
    ],
  },
  {
    id: "database",
    label: "Data",
    title: "Data And Storage",
    skills: [
      {
        id: "firebase",
        name: "Firebase",
        level: "Advanced",
        category: "database",
      },
      {
        id: "sqlite",
        name: "SQLite",
        level: "Intermediate",
        category: "database",
      },
      {
        id: "firestore",
        name: "Firestore",
        level: "Advanced",
        category: "database",
      },
      {
        id: "data-modeling",
        name: "Data Modeling",
        level: "Intermediate",
        category: "database",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    title: "Delivery Tools",
    skills: [
      {
        id: "git",
        name: "Git",
        level: "Advanced",
        category: "tools",
      },
      {
        id: "postman",
        name: "Postman",
        level: "Advanced",
        category: "tools",
      },
      {
        id: "vercel",
        name: "Vercel",
        level: "Intermediate",
        category: "tools",
      },
      {
        id: "deployment",
        name: "Deployment",
        level: "Intermediate",
        category: "tools",
      },
    ],
  },
  {
    id: "learning",
    label: "Learning",
    title: "Currently Improving",
    skills: [
      {
        id: "testing",
        name: "Automated Testing",
        level: "Learning",
        category: "learning",
      },
      {
        id: "cloud-functions",
        name: "Cloud Functions",
        level: "Learning",
        category: "learning",
      },
    ],
  },
];

export const skills = SKILL_CATEGORIES.flatMap((category) => category.skills);
