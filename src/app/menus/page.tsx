import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { MenusCatalog } from "@/components/sections/MenusCatalog";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import {
  fetchMenuCategories,
  fetchProducts,
  mapApiCategoryToStorefront,
  mapApiItemToStorefront,
} from "@/lib/api";

async function MenusCatalogContent() {
  const [apiCategories, apiProducts] = await Promise.all([
    fetchMenuCategories(),
    fetchProducts(),
  ]);

  const categories = apiCategories
    ? apiCategories.map(mapApiCategoryToStorefront)
    : undefined;
  const products = apiProducts
    ? apiProducts.map(mapApiItemToStorefront)
    : undefined;

  return <MenusCatalog categories={categories} products={products} />;
}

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
        <MenusCatalogContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
