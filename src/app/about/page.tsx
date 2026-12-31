import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { BrandSliderSection } from "@/components/sections/BrandSliderSection";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { MeetTheChefSection } from "@/components/sections/MeetTheChefSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { buildPageMetadata, fetchPage } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("about");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "About",
    description:
      "Meet the culinary team behind Halal Catering and learn about our certified Halal sourcing, craft, and hospitality approach.",
  });
}

async function AboutContent() {
  const pageData = await fetchPage("about");
  const headerContent =
    pageData && pageData !== "not_found"
      ? (pageData.cms_sections?.header?.content as
          | { title?: string; subtitle?: string; image_url?: string }
          | undefined)
      : undefined;

  return (
    <div>
      <PageHeader
        title={headerContent?.title || "About"}
        subtitle={headerContent?.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        imageSrc={headerContent?.image_url || "/images/pageheader.jpg"}
        imageAlt="Candlelit private dining table"
      />
      <AboutSection />
      <MeetTheChefSection />
      <TeamSection />
      <HowItWorksSection />
      <BrandSliderSection durationSeconds={65} />
      <TestimonialsSection />
      <EveningCtaBanner />
    </div>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg" aria-hidden="true" />}>
      <AboutContent />
    </Suspense>
  );
}
