import { DiningExperiencesSection } from "@/components/sections/DiningExperiencesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuickInquiryBar } from "@/components/sections/QuickInquiryBar";

export default function HomePage() {
  return (
    <>
      <HeroSection
        videoSrc="/images/hero/hero-video.mp4"
        posterSrc="/images/hero/hero-banner.jpg"
      />
      <QuickInquiryBar />
      <DiningExperiencesSection/>
    </>
  );
}