export const PROFILE = {
  name: "RAKESH SHARMA",
  displayName: "Rakesh Sharma",
  shortName: "Rakesh",
  initials: "RS",
  email: "rakeshsharma979700@gmail.com",
  githubUrl: "https://github.com/rakeshsharma2006",
  githubHandle: "rakeshsharma2006",
  linkedinUrl: "https://www.linkedin.com/in/rakesh-sharma-514508407/",
  telegramHandle: "@sharmarakesh97",
  telegramUrl: "https://t.me/sharmarakesh97",
  role: "Flutter & Full Stack Developer",
  siteName: "Rakesh Sharma Portfolio",
} as const;

export const PROFILE_SOCIALS = [
  {
    label: "GitHub",
    href: PROFILE.githubUrl,
  },
  {
    label: "LinkedIn",
    href: PROFILE.linkedinUrl,
  },
  {
    label: "Telegram",
    href: PROFILE.telegramUrl,
  },
  {
    label: "Email",
    href: `mailto:${PROFILE.email}`,
  },
] as const;
