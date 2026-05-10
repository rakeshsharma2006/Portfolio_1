import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/ui/PageLoader";
import { NoiseBg } from "@/components/ui/NoiseBg";
import { ToastProvider } from "@/components/ui/Toast";
import { PageProgress } from "@/components/ui/PageProgress";
import { AnimatedCursor } from "@/components/ui/AnimatedCursor";
import { BackToTop } from "@/components/ui/BackToTop";
import { Analytics } from "@/components/analytics/Analytics";
import { SpeedInsights } from "@/components/analytics/SpeedInsights";
import { PROFILE } from "@/data/profile";
import { createMetadata } from "@/lib/seo/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createMetadata({
  title: `${PROFILE.name} | ${PROFILE.role}`,
  exactTitle: true,
  description:
    "Freelance Flutter developer specializing in mobile apps, Firebase integration and startup MVPs. Available for projects.",
  keywords: [
    "Flutter developer",
    "hire Flutter developer",
    "mobile app developer",
    "freelance Flutter",
    "Firebase developer",
    "startup MVP developer",
  ],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ToastProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>

          <NoiseBg />
          <AnimatedCursor />
          <PageProgress />
          <BackToTop />
          <PageLoader />

          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>

          <Analytics />
          <SpeedInsights />
        </ToastProvider>
      </body>
    </html>
  );
}
