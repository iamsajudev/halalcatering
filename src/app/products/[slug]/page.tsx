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
    const product = getProductBySlug(slug);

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
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const category = getMenuCategoryBySlug(product.categorySlug);
    const relatedProducts = getRelatedProducts(product, 4);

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