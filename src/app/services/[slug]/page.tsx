import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import {
  SERVICE_PACKAGES,
  getServicePackageBySlug,
  type ServicePackage,
} from "@/data/services";
import { ServiceDetailsSection } from "@/components/sections/ServiceDetailsSection";
import { fetchServiceBySlug, mapApiServiceToStorefront } from "@/lib/api";

interface ServiceSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: ServiceSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const apiData = await fetchServiceBySlug(slug);

  if (apiData === "not_found") {
    return { title: "Service Not Found" };
  }

  const service = apiData
    ? mapApiServiceToStorefront(apiData.package)
    : getServicePackageBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} | Halal Catering Services`,
    description: service.subtitle,
  };
}

async function ServiceDetailsSectionAll({ params }: ServiceSlugPageProps) {
  const { slug } = await params;
  const apiData = await fetchServiceBySlug(slug);

  if (apiData === "not_found") {
    notFound();
  }

  let service: ServicePackage | undefined;
  let otherServices: ServicePackage[];

  if (apiData) {
    service = mapApiServiceToStorefront(apiData.package);
    otherServices = apiData.other_packages.map(mapApiServiceToStorefront);
  } else {
    service = getServicePackageBySlug(slug);
    if (!service) {
      notFound();
    }
    const currentSlug = service.slug;
    otherServices = SERVICE_PACKAGES.filter(
      (item) => item.slug !== currentSlug
    );
  }

  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={service.eyebrow}
        title={service.title}
        subtitle={service.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        imageSrc={service.imageSrc}
        imageAlt={service.imageAlt}
      />

      <ServiceDetailsSection
        service={service}
        otherServices={otherServices}
      />

      <EveningCtaBanner />
    </div>
  );
}

export default function ServiceSlugPage({ params }: ServiceSlugPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="h-72 animate-pulse rounded-3xl bg-surface/70" />
        </div>
      }
    >
      <ServiceDetailsSectionAll params={params} />
    </Suspense>
  );
}
