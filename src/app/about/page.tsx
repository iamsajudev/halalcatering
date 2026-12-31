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
import { buildPageMetadata, fetchBootstrap, fetchPage } from "@/lib/api";
import type { HowItWorksStep } from "@/components/sections/HowItWorksSection";
import type { PartnerBrand } from "@/components/sections/BrandSliderSection";
import type { TrustedPartner } from "@/components/sections/TeamSection";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("about");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "About",
    description:
      "Meet the culinary team behind Halal Catering and learn about our certified Halal sourcing, craft, and hospitality approach.",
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

async function AboutContent() {
  const [pageData, bootstrap] = await Promise.all([
    fetchPage("about"),
    fetchBootstrap(),
  ]);
  const data = pageData && pageData !== "not_found" ? pageData : null;
  const headerContent = data?.cms_sections?.header?.content as
    | { title?: string; subtitle?: string; image_url?: string }
    | undefined;

  const teamMembers = data?.team_members?.length
    ? data.team_members.map((m) => ({
        id: String(m.id),
        name: m.name,
        role: m.role,
        image: m.image_url || "/images/team/julien-marchetti-executive-chef.webp",
        bio: m.bio || undefined,
      }))
    : undefined;

  const processSteps = data?.process_steps?.length
    ? data.process_steps.map((s) => ({
        number: s.step_number,
        title: s.title,
        description: s.description,
        icon:
          s.icon && STEP_ICON_SET.has(s.icon as HowItWorksStep["icon"])
            ? (s.icon as HowItWorksStep["icon"])
            : "message",
      }))
    : undefined;

  const partnerBrands = data?.partner_brands?.length
    ? data.partner_brands.map((b) => ({
        id: String(b.id),
        name: b.name,
        subtitle: b.subtitle || undefined,
        variant:
          b.variant && BRAND_VARIANTS.has(b.variant as PartnerBrand["variant"])
            ? (b.variant as PartnerBrand["variant"])
            : "farms",
      }))
    : undefined;

  const trustedPartners = data?.partner_brands?.length
    ? data.partner_brands.map((b) => ({
        id: String(b.id),
        label: b.name,
        sublabel: b.subtitle || undefined,
        kind:
          b.variant && TRUSTED_KINDS.has(b.variant as TrustedPartner["kind"])
            ? (b.variant as TrustedPartner["kind"])
            : "magnolia",
      }))
    : undefined;

  const testimonials = data?.testimonials?.length
    ? data.testimonials.map((t) => ({
        id: String(t.id),
        name: t.name,
        role: t.role,
        quote: t.quote,
        avatar: t.avatar_url || "/images/testimonial-1.jpg",
        rating: t.rating || 5,
        featured: t.is_featured,
      }))
    : undefined;

  const phoneDisplay = bootstrap?.site.phone_display || "(843) 555-0147";
  const phoneHref = bootstrap?.site.phone_href || "tel:+18435550147";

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
      <TeamSection members={teamMembers} partners={trustedPartners} />
      <HowItWorksSection steps={processSteps} />
      <BrandSliderSection durationSeconds={65} brands={partnerBrands} />
      <TestimonialsSection
        testimonials={testimonials}
        phoneDisplay={phoneDisplay}
        phoneHref={phoneHref}
      />
      <EveningCtaBanner phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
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
