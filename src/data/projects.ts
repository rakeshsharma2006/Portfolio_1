export const PROJECT_CATEGORIES = [
  "mobile",
  "web",
  "fullstack",
  "gaming",
  "saas",
  "Gaming / Tournament Platform",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  mobile: "Mobile",
  web: "Web",
  fullstack: "Full Stack",
  gaming: "Gaming",
  saas: "SaaS",
  "Gaming / Tournament Platform": "Gaming / Tournament Platform",
};

export type ProjectStatus = "live" | "in-progress" | "archived" | "Production MVP";

export type ScreenshotType = "mobile" | "desktop" | "admin";
export type VideoType = "app" | "admin";

export interface Screenshot {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  type: ScreenshotType;
}

export interface VideoDemo {
  id: string;
  title: string;
  description?: string;
  url: string;
  thumbnail: string;
  type: VideoType;
}

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
  impact: string;
}

export interface AdminPanel {
  exists: boolean;
  description: string;
  screenshots: Screenshot[];
  videos: VideoDemo[];
  features: string[];
}

export interface ProjectLinks {
  github?: string;
  live?: string;
  docs?: string;
  apk?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  shortDescription: string;
  subtitle: string;
  thumbnail: string;
  logo: string;
  coverImage: string;
  screenshots: Screenshot[];
  adminScreenshots: Screenshot[];
  appDemoVideo: VideoDemo;
  adminDemoVideo: VideoDemo;
  videos: VideoDemo[];
  adminVideos: VideoDemo[];
  technologies: string[];
  features: string[];
  apk: string;
  status: ProjectStatus;
  role: string;
  duration: string;
  year: string;
  client: string;
  longDescription: string;
  stats: ProjectStat[];
  challenges: Challenge[];
  adminPanel: AdminPanel;
  links: ProjectLinks;
  featured: boolean;
  date: string;
}

const BATTLE_NIX_THUMBNAIL = "/projects/battlenix/thumbnails/thumbnails-logo.png";
const BATTLE_NIX_LOGO = "/projects/battlenix/logo/icon.png";
const BATTLE_NIX_APP_DEMO_VIDEO = "/projects/battlenix/videos/app-demo.mp4";
const BATTLE_NIX_ADMIN_DEMO_VIDEO = "/projects/battlenix/admin/video/admin-demo.mp4";
const BATTLE_NIX_APK = "/projects/battlenix/apk/app-armeabi-v7a-release.apk";

const battlenixAppScreenshots: Screenshot[] = [
  {
    id: "battlenix-admin-screen",
    url: "/projects/battlenix/screenshots/admin-screen.png",
    alt: "BattleNix admin entry screen",
    caption: "Admin access from the BattleNix mobile app.",
    type: "mobile",
  },
  {
    id: "battlenix-home-screen",
    url: "/projects/battlenix/screenshots/home-screen.png",
    alt: "BattleNix home screen",
    caption: "Tournament discovery and player entry point.",
    type: "mobile",
  },
  {
    id: "battlenix-joinmatch-screen",
    url: "/projects/battlenix/screenshots/joinmatch-screen.png",
    alt: "BattleNix join match screen",
    caption: "Player match joining workflow.",
    type: "mobile",
  },
  {
    id: "battlenix-leaderboard-screen",
    url: "/projects/battlenix/screenshots/leaderboard-screen.png",
    alt: "BattleNix leaderboard screen",
    caption: "Rankings and competitive performance tracking.",
    type: "mobile",
  },
  {
    id: "battlenix-login-screen",
    url: "/projects/battlenix/screenshots/login-screen.png",
    alt: "BattleNix login screen",
    caption: "Secure player authentication flow.",
    type: "mobile",
  },
  {
    id: "battlenix-profile-screen",
    url: "/projects/battlenix/screenshots/profile-screen.png",
    alt: "BattleNix profile screen",
    caption: "Player profile and account summary.",
    type: "mobile",
  },
  {
    id: "battlenix-roominfo-screen",
    url: "/projects/battlenix/screenshots/roominfo-screen.png",
    alt: "BattleNix room information screen",
    caption: "Room ID and match access information.",
    type: "mobile",
  },
  {
    id: "battlenix-support-screen",
    url: "/projects/battlenix/screenshots/support-screen.png",
    alt: "BattleNix support screen",
    caption: "Player support and help flow.",
    type: "mobile",
  },
  {
    id: "battlenix-winner-screen",
    url: "/projects/battlenix/screenshots/winner-screen.png",
    alt: "BattleNix winner screen",
    caption: "Winner results and tournament outcome display.",
    type: "mobile",
  },
];

const battlenixAdminScreenshots: Screenshot[] = [
  {
    id: "battlenix-admin-help-screen",
    url: "/projects/battlenix/admin/screenshot/admin-helpscreen.png",
    alt: "BattleNix admin help screen",
    caption: "Support ticket and help request handling.",
    type: "admin",
  },
  {
    id: "battlenix-admin-payment-screen",
    url: "/projects/battlenix/admin/screenshot/admin-paymentscreen.png",
    alt: "BattleNix admin payment screen",
    caption: "Payment review and transaction management.",
    type: "admin",
  },
  {
    id: "battlenix-admin-referral-screen",
    url: "/projects/battlenix/admin/screenshot/admin-refralscreen.png",
    alt: "BattleNix admin referral screen",
    caption: "Referral tracking and reward management.",
    type: "admin",
  },
  {
    id: "battlenix-admin-dashboard-screen",
    url: "/projects/battlenix/admin/screenshot/admin-dashboard-screen.png",
    alt: "BattleNix admin dashboard screen",
    caption: "Central dashboard for tournament operations.",
    type: "admin",
  },
  {
    id: "battlenix-admin-login-screen",
    url: "/projects/battlenix/admin/screenshot/admin-login-screen.png",
    alt: "BattleNix admin login screen",
    caption: "Secure admin authentication entry point.",
    type: "admin",
  },
  {
    id: "battlenix-admin-match-create-screen",
    url: "/projects/battlenix/admin/screenshot/admin-matchcreate-screen.png",
    alt: "BattleNix admin match create screen",
    caption: "Tournament and match creation workflow.",
    type: "admin",
  },
  {
    id: "battlenix-admin-match-live-screen",
    url: "/projects/battlenix/admin/screenshot/admin-matchlive-screen.png",
    alt: "BattleNix admin live match screen",
    caption: "Live match control and monitoring.",
    type: "admin",
  },
  {
    id: "battlenix-admin-room-id-info-screen",
    url: "/projects/battlenix/admin/screenshot/admin-roomidinfo-screen.png",
    alt: "BattleNix admin room ID info screen",
    caption: "Room ID publishing and match access controls.",
    type: "admin",
  },
  {
    id: "battlenix-admin-winner-screen",
    url: "/projects/battlenix/admin/screenshot/admin-winner-screen.png",
    alt: "BattleNix admin winner screen",
    caption: "Winner verification and result management.",
    type: "admin",
  },
];

const battlenixAppDemoVideo: VideoDemo = {
  id: "battlenix-app-demo",
  title: "BattleNix App Demo",
  description: "Mobile app walkthrough covering authentication, match joining, profiles and leaderboards.",
  url: BATTLE_NIX_APP_DEMO_VIDEO,
  thumbnail: BATTLE_NIX_THUMBNAIL,
  type: "app",
};

const battlenixAdminDemoVideo: VideoDemo = {
  id: "battlenix-admin-demo",
  title: "BattleNix Admin Demo",
  description: "Admin panel walkthrough for dashboard operations, match control and tournament handling.",
  url: BATTLE_NIX_ADMIN_DEMO_VIDEO,
  thumbnail: BATTLE_NIX_THUMBNAIL,
  type: "admin",
};

export const PROJECTS: Project[] = [
  {
    id: "battlenix",
    title: "BattleNix",
    slug: "battlenix",
    category: "Gaming / Tournament Platform",
    status: "Production MVP",
    description:
      "A modern Flutter-based gaming and tournament platform focused on real-time interactions, match management, leaderboard systems, secure authentication and admin-controlled tournament handling.",
    shortDescription: "Flutter gaming and tournament platform with real-time match operations.",
    subtitle: "Flutter-based gaming and tournament platform",
    thumbnail: BATTLE_NIX_THUMBNAIL,
    logo: BATTLE_NIX_LOGO,
    coverImage: BATTLE_NIX_THUMBNAIL,
    screenshots: [...battlenixAppScreenshots, ...battlenixAdminScreenshots],
    adminScreenshots: battlenixAdminScreenshots,
    appDemoVideo: battlenixAppDemoVideo,
    adminDemoVideo: battlenixAdminDemoVideo,
    videos: [battlenixAppDemoVideo, battlenixAdminDemoVideo],
    adminVideos: [battlenixAdminDemoVideo],
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "JWT Authentication",
      "REST APIs",
      "SQLite",
      "Node.js",
      "Git",
      "Postman",
    ],
    features: [
      "JWT Authentication",
      "Real-time tournament system",
      "Match joining system",
      "Live match handling",
      "Leaderboard tracking",
      "Winner management",
      "Admin dashboard",
      "Room ID management",
      "Payment management",
      "Referral system",
      "Responsive dark gaming UI",
      "Firebase integration",
    ],
    apk: BATTLE_NIX_APK,
    role: "Flutter and Full Stack Developer",
    duration: "Production MVP",
    year: "2026",
    client: "BattleNix",
    longDescription:
      "BattleNix is a mobile-first gaming and tournament platform built with Flutter and backed by Firebase, REST APIs and JWT-secured authentication. The system supports real-time tournament flows, match joining, live match handling, leaderboard tracking, winner management and an admin-controlled workflow for rooms, payments, referrals and support operations.",
    stats: [
      { label: "App Screens", value: `${battlenixAppScreenshots.length}` },
      { label: "Admin Screens", value: `${battlenixAdminScreenshots.length}` },
      { label: "Demo Videos", value: "2" },
      { label: "Platform", value: "Android" },
    ],
    challenges: [
      {
        title: "Secure tournament access",
        problem:
          "Players need a fast sign-in and match joining flow without exposing protected tournament actions.",
        solution:
          "JWT authentication gates user sessions and protects API-driven match actions before tournament entry is allowed.",
        impact:
          "Players can move quickly from login to match entry while sensitive actions remain protected.",
      },
      {
        title: "Live match operations",
        problem:
          "Tournament administrators need reliable controls for publishing room IDs, tracking live matches and managing winners.",
        solution:
          "The admin panel separates match creation, live match handling, room ID management and winner workflows into dedicated operational screens.",
        impact:
          "Admin work stays structured during active tournaments and results can be managed consistently.",
      },
      {
        title: "Competitive player experience",
        problem:
          "Gaming users need immediate feedback around standings, rewards, support and profile activity.",
        solution:
          "Leaderboard tracking, winner screens, referral flows, payment management and support screens are surfaced through a responsive dark gaming UI.",
        impact:
          "The app feels focused on repeated tournament participation instead of a static event listing.",
      },
    ],
    adminPanel: {
      exists: true,
      description:
        "Admin-controlled tournament handling for match creation, live rooms, payments, referrals, support and winner management.",
      screenshots: battlenixAdminScreenshots,
      videos: [battlenixAdminDemoVideo],
      features: [
        "Admin dashboard",
        "Match creation",
        "Live match control",
        "Room ID management",
        "Winner management",
        "Payment management",
        "Referral system",
        "Help and support handling",
      ],
    },
    links: {
      apk: BATTLE_NIX_APK,
    },
    featured: true,
    date: "2026",
  },
];

export const projects = PROJECTS;

export function getAllProjects(): Project[] {
  return [...PROJECTS];
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return PROJECTS.filter((project) => project.category === category);
}

export function getProjectCategories(): ProjectCategory[] {
  return Array.from(new Set(PROJECTS.map((project) => project.category)));
}
