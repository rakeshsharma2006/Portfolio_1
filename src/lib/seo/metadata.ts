import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";

const BASE_TITLE = `${PROFILE.name} | ${PROFILE.role}`;
const DEFAULT_DESCRIPTION =
  "Freelance Flutter developer building mobile apps, startup MVPs and scalable digital experiences.";
const DEFAULT_IMAGE = "/og/og-default.png";
const DEFAULT_KEYWORDS = [
  "Flutter developer",
  "Dart developer",
  "Firebase developer",
  "mobile app developer",
  "freelance Flutter",
  "startup MVP developer",
  "JWT authentication",
  "REST API integration",
  "Flutter app development",
];

export interface MetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  exactTitle?: boolean;
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createMetadata({
  title = BASE_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = DEFAULT_IMAGE,
  noIndex = false,
  keywords = DEFAULT_KEYWORDS,
  exactTitle = false,
}: MetadataOptions = {}): Metadata {
  const pageTitle =
    exactTitle || title === BASE_TITLE ? title : `${title} - ${PROFILE.displayName}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    metadataBase: new URL(getSiteUrl()),
    title: pageTitle,
    description,
    keywords,
    authors: [{ name: PROFILE.displayName }],
    creator: PROFILE.displayName,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: pageTitle,
      description,
      siteName: PROFILE.siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      creator: PROFILE.telegramHandle,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}
