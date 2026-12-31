import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { MenuCategorySection } from "@/components/sections/MenuCategorySection";
import {
  MENU_CATEGORIES,
  getMenuCategoryBySlug,
  getProductsByCategorySlug,
  getRelatedProducts,
  type CateringProduct,
  type MenuCategory,
} from "@/data/menus";
import {
  fetchMenuCategoryBySlug,
  fetchProducts,
  mapApiCategoryToStorefront,
  mapApiItemToStorefront,
} from "@/lib/api";

interface MenuSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MENU_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: MenuSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const apiData = await fetchMenuCategoryBySlug(slug);

  if (apiData === "not_found") {
    return { title: "Category Not Found" };
  }

  const category = apiData
    ? mapApiCategoryToStorefront(apiData.category)
    : getMenuCategoryBySlug(slug);

  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${category.title} | Halal Catering`,
    description: category.description,
  };
}

async function MenuSlugContent({ params }: MenuSlugPageProps) {
  const { slug } = await params;
  const apiData = await fetchMenuCategoryBySlug(slug);

  if (apiData === "not_found") {
    notFound();
  }

  let category: MenuCategory | undefined;
  let products: CateringProduct[];
  let otherCategories: MenuCategory[];
  let recommendedProducts: CateringProduct[];

  if (apiData) {
    category = mapApiCategoryToStorefront(apiData.category);
    products = (apiData.category.items ?? []).map(mapApiItemToStorefront);
    otherCategories = apiData.other_categories.map(mapApiCategoryToStorefront);

    if (products.length > 0) {
      recommendedProducts = products.slice(0, 4);
    } else {
      const fallbackFeatured = await fetchProducts({ featured: true });
      recommendedProducts = fallbackFeatured
        ? fallbackFeatured.slice(0, 4).map(mapApiItemToStorefront)
        : [];
    }
  } else {
    category = getMenuCategoryBySlug(slug);
    if (!category) {
      notFound();
    }
    products = getProductsByCategorySlug(category.slug);
    recommendedProducts =
      products.length > 0 ? getRelatedProducts(products[0], 4) : [];
    const currentSlug = category.slug;
    otherCategories = MENU_CATEGORIES.filter(
      (item) => item.slug !== currentSlug
    );
  }

  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={`Category ${category.index}`}
        title={category.title}
        subtitle={category.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Menus", href: "/menus" },
          { label: category.title },
        ]}
        imageSrc={category.image}
        imageAlt={category.title}
      />

      <MenuCategorySection
        category={category}
        products={products}
        recommendedProducts={recommendedProducts}
        otherCategories={otherCategories}
      />

      <EveningCtaBanner />
    </div>
  );
}

export default function MenuSlugPage({ params }: MenuSlugPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="h-72 animate-pulse rounded-3xl bg-surface/70" />
        </div>
      }
    >
      <MenuSlugContent params={params} />
    </Suspense>
  );
}
