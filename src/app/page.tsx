import { Hero } from "@/components/sections/Hero";
import { StatsSection } from "@/components/sections/StatsSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { AboutSummary } from "@/components/sections/AboutSummary";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABanner } from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <TechMarquee />
      <FeaturedProjects />
      <Services />
      <Skills />
      <AboutSummary />
      <ExperienceTimeline />
      <CurrentlyBuilding />
      <Testimonials />
      <CTABanner />
    </>
  );
}
