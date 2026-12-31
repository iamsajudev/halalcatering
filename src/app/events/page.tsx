import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { EventsSection } from "@/components/sections/EventsSection";
import { fetchPage } from "@/lib/api";

async function EventsContent() {
  const pageData = await fetchPage("events");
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

      <EventsSection />

      <EveningCtaBanner />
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
