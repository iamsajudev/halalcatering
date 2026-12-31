import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { ProductDetailsSection } from "@/components/sections/ProductDetailsSection";
import {
  CATERING_PRODUCTS,
  getMenuCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/menus";
import {
  fetchMenuCategoryBySlug,
  fetchProductBySlug,
  mapApiCategoryToStorefront,
  mapApiItemToStorefront,
} from "@/lib/api";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATERING_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const apiData = await fetchProductBySlug(slug);

  if (apiData === "not_found") {
    return { title: "Product Not Found" };
  }

  const product = apiData
    ? mapApiItemToStorefront(apiData.product)
    : getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | ${product.category}`,
    description: product.description,
  };
}

async function ProductSlugContent({ params }: ProductSlugPageProps) {
  const { slug } = await params;
  const apiData = await fetchProductBySlug(slug);

  if (apiData === "not_found") {
    notFound();
  }

  let product;
  let category;
  let relatedProducts;

  if (apiData) {
    product = mapApiItemToStorefront(apiData.product);
    relatedProducts = apiData.related_products.map(mapApiItemToStorefront);

    const catRes = product.categorySlug
      ? await fetchMenuCategoryBySlug(product.categorySlug)
      : null;
    category =
      catRes && catRes !== "not_found"
        ? mapApiCategoryToStorefront(catRes.category)
        : getMenuCategoryBySlug(product.categorySlug);
  } else {
    product = getProductBySlug(slug);
    if (!product) {
      notFound();
    }
    category = getMenuCategoryBySlug(product.categorySlug);
    relatedProducts = getRelatedProducts(product, 4);
  }

  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={`${product.category} · ${product.course}`}
        title={product.name}
        subtitle={product.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Menus", href: "/menus" },
          { label: product.category, href: `/menus/${product.categorySlug}` },
          { label: product.name },
        ]}
        imageSrc={product.image}
        imageAlt={product.name}
      />

      <ProductDetailsSection
        product={product}
        category={category}
        relatedProducts={relatedProducts}
      />

      <EveningCtaBanner />
    </div>
  );
}

export default function ProductSlugPage({ params }: ProductSlugPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="h-80 animate-pulse rounded-3xl bg-surface/70" />
        </div>
      }
    >
      <ProductSlugContent params={params} />
    </Suspense>
  );
}
