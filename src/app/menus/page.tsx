import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MenusCatalog } from "@/components/sections/MenusCatalog";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";

export default function MenusPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow="Seasonal Editions"
        title="Menus & Pairings"
        subtitle="Thoughtfully composed courses, communal tables, and certified Halal offerings tailored to your room."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Menus" },
        ]}
        imageSrc="/images/pageheader.jpg"
        imageAlt="Candlelit private dining table"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading menus...
          </div>
        }
      >
        <MenusCatalog />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}