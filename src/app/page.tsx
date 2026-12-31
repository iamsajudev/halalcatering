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
  mapApiCategoryToStorefront,
  mapApiItemToStorefront,
  mapApiServiceToStorefront,
} from "@/lib/api";
import type { HowItWorksStep } from "@/components/sections/HowItWorksSection";
import type { PartnerBrand } from "@/components/sections/BrandSliderSection";
import type { TrustedPartner } from "@/components/sections/TeamSection";

export async function generateMetadata(): Promise<Metadata> {
  const homeData = await fetchHome();
  return buildPageMetadata(homeData?.seo, {
    title: "Halal Catering — Catering & Hospitality",
    description:
      "Certified Halal private dining, wedding banquets, and executive catering in Charleston & the Lowcountry.",
  });
}

const STEP_ICON_SET = new Set<HowItWorksStep["icon"]>([
  "message",
  "menu",
  "confirm",
  "evening",
]);
const BRAND_VARIANTS = new Set<PartnerBrand["variant"]>([
  "oyster",
  "magnolia",
  "ember",
  "cellars",
  "farms",
]);
const TRUSTED_KINDS = new Set<TrustedPartner["kind"]>([
  "magnolia",
  "ember",
  "tidewater",
  "palmetto",
  "butler",
]);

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

  const categories = homeData?.categories?.length
    ? homeData.categories.map(mapApiCategoryToStorefront)
    : undefined;

  const products = homeData?.products?.length
    ? homeData.products.map(mapApiItemToStorefront)
    : undefined;

  const moments = homeData?.moments?.length
    ? homeData.moments.map((m) => ({
        id: String(m.id),
        src: m.image_url || "/images/gallery/1.jpg",
        alt: m.alt_text || m.caption || "Catering moment",
        caption: m.caption || "",
        location: m.location || "",
      }))
    : undefined;

  const recentEvents = homeData?.events?.length
    ? homeData.events.map((e) => ({
        id: e.slug || String(e.id),
        category: e.category,
        title: e.title,
        subtitle: e.subtitle || e.formatted_price || "",
        image: e.image_url || "/images/services/1.jpg",
        href: e.href || `/events#${e.slug}`,
      }))
    : undefined;

  const processSteps = homeData?.process_steps?.length
    ? homeData.process_steps.map((s) => ({
        number: s.step_number,
        title: s.title,
        description: s.description,
        icon:
          s.icon && STEP_ICON_SET.has(s.icon as HowItWorksStep["icon"])
            ? (s.icon as HowItWorksStep["icon"])
            : "message",
      }))
    : undefined;

  const partnerBrands = homeData?.partner_brands?.length
    ? homeData.partner_brands.map((b) => ({
        id: String(b.id),
        name: b.name,
        subtitle: b.subtitle || undefined,
        variant:
          b.variant && BRAND_VARIANTS.has(b.variant as PartnerBrand["variant"])
            ? (b.variant as PartnerBrand["variant"])
            : "farms",
      }))
    : undefined;

  const trustedPartners = homeData?.partner_brands?.length
    ? homeData.partner_brands.map((b) => ({
        id: String(b.id),
        label: b.name,
        sublabel: b.subtitle || undefined,
        kind:
          b.variant && TRUSTED_KINDS.has(b.variant as TrustedPartner["kind"])
            ? (b.variant as TrustedPartner["kind"])
            : "magnolia",
      }))
    : undefined;

  const testimonials = homeData?.testimonials?.length
    ? homeData.testimonials.map((t) => ({
        id: String(t.id),
        name: t.name,
        role: t.role,
        quote: t.quote,
        avatar: t.avatar_url || "/images/testimonial-1.jpg",
        rating: t.rating || 5,
        featured: t.is_featured,
      }))
    : undefined;

  const teamMembers = homeData?.team_members?.length
    ? homeData.team_members.map((m) => ({
        id: String(m.id),
        name: m.name,
        role: m.role,
        image: m.image_url || "/images/team/julien-marchetti-executive-chef.webp",
        bio: m.bio || undefined,
      }))
    : undefined;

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
  const phoneHref = bootstrap?.site.phone_href || "tel:+18435550147";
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
      <DiningExperiencesSection items={categories} />
      <AboutSection />
      <SimpleMenusSection products={products} categories={categories} />
      <MomentsSliderSection durationSeconds={60} moments={moments} />
      <RecentEventsSection events={recentEvents} />
      <HowItWorksSection steps={processSteps} />
      <BrandSliderSection durationSeconds={65} brands={partnerBrands} />
      <OccasionsSection occasions={serviceOccasions} />
      <TestimonialsSection
        testimonials={testimonials}
        phoneDisplay={phoneDisplay}
        phoneHref={phoneHref}
      />
      <TeamSection members={teamMembers} partners={trustedPartners} />
      <ProposalSection
        phoneDisplay={phoneDisplay}
        phoneHref={phoneHref}
        email={email}
      />
      <EveningCtaBanner phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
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
