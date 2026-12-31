import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { EventsSection } from "@/components/sections/EventsSection";
import {
  buildPageMetadata,
  fetchBootstrap,
  fetchMenuCategories,
  fetchPage,
  fetchServices,
  mapApiCategoryToStorefront,
  mapApiServiceToStorefront,
} from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("events");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "Events & Occasions",
    description:
      "Explore recent weddings, executive summits, and private gatherings catered with certified Halal menus.",
  });
}

async function EventsContent() {
  const [pageData, apiCategories, apiServices, bootstrap] = await Promise.all([
    fetchPage("events"),
    fetchMenuCategories(),
    fetchServices(),
    fetchBootstrap(),
  ]);
  const headerContent =
    pageData && pageData !== "not_found"
      ? (pageData.cms_sections?.header?.content as
          | {
              eyebrow?: string;
              title?: string;
              subtitle?: string;
              image_url?: string;
            }
          | undefined)
      : undefined;

  const categories = apiCategories?.length
    ? apiCategories.map(mapApiCategoryToStorefront)
    : undefined;
  const packages = apiServices?.packages?.length
    ? apiServices.packages.map(mapApiServiceToStorefront)
    : undefined;
  const phoneDisplay = bootstrap?.site.phone_display || "(843) 555-0147";
  const phoneHref = bootstrap?.site.phone_href || "tel:+18435550147";

  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={headerContent?.eyebrow || "Events & Occasions"}
        title={
          headerContent?.title ||
          "Gatherings crafted around Halal hospitality"
        }
        subtitle={
          headerContent?.subtitle ||
          "From intimate chef-hosted dinners to full-scale weddings and executive summits, we plan menus and service around your room."
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events" },
        ]}
        imageSrc={
          headerContent?.image_url || "/images/category/Party-Platters.jpg"
        }
        imageAlt="Event catering spread"
      />

      <EventsSection categories={categories} packages={packages} />

      <EveningCtaBanner phoneDisplay={phoneDisplay} phoneHref={phoneHref} />
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-bg" aria-hidden="true" />}>
      <EventsContent />
    </Suspense>
  );
}
