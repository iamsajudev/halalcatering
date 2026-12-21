import { AboutSection } from "@/components/sections/AboutSection";
import { BrandSliderSection } from "@/components/sections/BrandSliderSection";
import { DiningExperiencesSection } from "@/components/sections/DiningExperiencesSection";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { MomentsSliderSection } from "@/components/sections/MomentsSliderSection";
import {
  OccasionsSection,
  type OccasionCard,
} from "@/components/sections/OccasionsSection";
import { ProposalSection } from "@/components/sections/ProposalSection";
import { QuickInquiryBar } from "@/components/sections/QuickInquiryBar";
import { RecentEventsSection } from "@/components/sections/RecentEventsSection";
import { SimpleMenusSection } from "@/components/sections/SampleMenusSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { SERVICE_PACKAGES } from "@/data/services";

const serviceOccasions: OccasionCard[] = SERVICE_PACKAGES.map((pkg) => ({
  id: pkg.slug,
  title: pkg.title,
  subtitle: `${pkg.startingPrice} · ${pkg.guestRange}`,
  image: pkg.imageSrc,
  href: pkg.href ?? `/services/${pkg.slug}`,
}));

export default function HomePage() {
  return (
    <>
      <HeroSection
        videoSrc="/images/hero/hero-video.mp4"
        posterSrc="/images/hero/hero-banner.jpg"
      />
      <QuickInquiryBar />
      <DiningExperiencesSection />
      <AboutSection />
      <SimpleMenusSection />
      <MomentsSliderSection durationSeconds={60} />
      <RecentEventsSection />
      <HowItWorksSection />
      <BrandSliderSection durationSeconds={65} />
      <OccasionsSection occasions={serviceOccasions} />
      <TestimonialsSection />
      <TeamSection />
      <ProposalSection />
      <EveningCtaBanner />
    </>
  );
}