import { PROFILE } from "@/data/profile";
import { SocialLink } from "@/types/portfolio";

/**
 * SOCIAL LINKS DATA
 */

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: PROFILE.githubUrl,
    icon: "/assets/icons/social/github.svg",
    label: "View my code on GitHub",
  },
  {
    platform: "LinkedIn",
    url: PROFILE.linkedinUrl,
    icon: "/assets/icons/social/linkedin.svg",
    label: "Connect with me on LinkedIn",
  },
  {
    platform: "Telegram",
    url: PROFILE.telegramUrl,
    icon: "/assets/icons/social/telegram.svg",
    label: "Message me on Telegram",
  },
  {
    platform: "Email",
    url: `mailto:${PROFILE.email}`,
    icon: "/assets/icons/social/email.svg",
    label: "Send me an email",
  },
];
