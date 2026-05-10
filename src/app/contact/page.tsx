import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";
import { PROFILE } from "@/data/profile";
import { createMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: `Hire ${PROFILE.displayName} | Flutter Developer for Freelance`,
    exactTitle: true,
    description:
      "Available for Flutter app development, MVP builds and Firebase integration. Start your project today.",
    path: "/contact",
    image: "/og/og-contact.png",
  });
}

export default function ContactPage() {
  return <ContactClient />;
}
