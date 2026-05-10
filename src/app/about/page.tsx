import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";
import { PROFILE } from "@/data/profile";
import { createMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: `About ${PROFILE.displayName} | ${PROFILE.role}`,
    exactTitle: true,
    description:
      "Self-taught Flutter developer with 2+ years experience. Specializing in mobile apps, Firebase and startup MVPs.",
    path: "/about",
    image: "/og/og-about.png",
  });
}

export default function AboutPage() {
  return <AboutClient />;
}
