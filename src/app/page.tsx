import { AboutSection } from "@/components/sections/AboutSection";
import { BrandSliderSection } from "@/components/sections/BrandSliderSection";
import { DiningExperiencesSection } from "@/components/sections/DiningExperiencesSection";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { MeetTheChefSection } from "@/components/sections/MeetTheChefSection";
import { MomentsSliderSection } from "@/components/sections/MomentsSliderSection";
import { OccasionsSection } from "@/components/sections/OccasionsSection";
import { ProposalSection } from "@/components/sections/ProposalSection";
import { QuickInquiryBar } from "@/components/sections/QuickInquiryBar";
import { RecentEventsSection } from "@/components/sections/RecentEventsSection";
import { SampleMenusSection } from "@/components/sections/SampleMenusSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection
        videoSrc="/images/hero/hero-video.mp4"
        posterSrc="/images/hero/hero-banner.jpg"
      />
      <QuickInquiryBar />
      <DiningExperiencesSection />
      <MeetTheChefSection />
      <AboutSection />
      <SampleMenusSection />
      <MomentsSliderSection durationSeconds={60} />
      <RecentEventsSection />
      <HowItWorksSection />
      <BrandSliderSection durationSeconds={65} />
      <OccasionsSection />
      <TestimonialsSection />
      <TeamSection />
      <ProposalSection />
      <EveningCtaBanner />
    </>
  );
}