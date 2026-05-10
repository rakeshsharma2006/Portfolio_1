import type { Project } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { getSiteUrl } from "@/lib/seo/metadata";

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonLdSchema = { [key: string]: JsonValue };

const SOCIAL_URLS = [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.telegramUrl];

export function personSchema(): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.displayName,
    jobTitle: PROFILE.role,
    description:
      "Freelance Flutter developer specializing in mobile apps, Firebase integration, JWT authentication and startup MVPs.",
    url: getSiteUrl(),
    sameAs: SOCIAL_URLS,
  };
}

export function websiteSchema(): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PROFILE.siteName,
    url: getSiteUrl(),
    author: personSchema(),
  };
}

export function softwareApplicationSchema(project: Project): JsonLdSchema {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory:
      project.category === "gaming" ||
      project.category === "Gaming / Tournament Platform"
        ? "GameApplication"
        : "BusinessApplication",
    operatingSystem: "Android, iOS",
    description: project.description,
    author: personSchema(),
  };
}

export function projectBreadcrumbSchema(project: Project): JsonLdSchema {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/projects/${project.slug}`,
      },
    ],
  };
}
