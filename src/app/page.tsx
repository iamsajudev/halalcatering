import { Suspense } from "react";
import type { Metadata } from "next";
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
import {
  buildPageMetadata,
  fetchBootstrap,
  fetchHome,
  mapApiServiceToStorefront,
} from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const homeData = await fetchHome();
  return buildPageMetadata(homeData?.seo, {
    title: "Halal Catering — Catering & Hospitality",
    description:
      "Certified Halal private dining, wedding banquets, and executive catering in Charleston & the Lowcountry.",
  });
}

async function HomeContent() {
  const [homeData, bootstrap] = await Promise.all([
    fetchHome(),
    fetchBootstrap(),
  ]);

  const packages = homeData?.packages?.length
    ? homeData.packages.map(mapApiServiceToStorefront)
    : SERVICE_PACKAGES;

  const serviceOccasions: OccasionCard[] = packages.map((pkg) => ({
    id: pkg.slug,
    title: pkg.title,
    subtitle: `${pkg.startingPrice} · ${pkg.guestRange}`,
    image: pkg.imageSrc,
    href: pkg.href ?? `/services/${pkg.slug}`,
  }));

  const heroContent = homeData?.cms_sections?.hero?.content as
    | {
        video_url?: string;
        image_url?: string;
        eyebrow?: string;
        headline_line_1?: string;
        headline_line_2?: string;
        body?: string;
      }
    | undefined;

  const phoneDisplay = bootstrap?.site.phone_display || "(843) 555-0147";
  const email = bootstrap?.site.email || "hello@halalcatering.us";

  return (
    <>
      <HeroSection
        videoSrc={heroContent?.video_url || "/images/hero/hero-video.mp4"}
        posterSrc={heroContent?.image_url || "/images/hero/hero-banner.jpg"}
        eyebrow={heroContent?.eyebrow}
        headlineLine1={heroContent?.headline_line_1}
        headlineLine2={heroContent?.headline_line_2}
        body={heroContent?.body}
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
      <ProposalSection phoneDisplay={phoneDisplay} email={email} />
      <EveningCtaBanner />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-bg" aria-hidden="true" />
      }
    >
      <HomeContent />
    </Suspense>
  );
}
