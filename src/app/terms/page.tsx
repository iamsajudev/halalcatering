import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { TermsSection } from "@/components/sections/TermsSection";
import {
  TERMS_META,
  TERMS_SECTIONS,
} from "@/data/terms";
import { buildPageMetadata, fetchPage } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("terms");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "Terms of Service",
    description:
      "Review website usage terms, proposal and booking conditions, venue responsibilities, and allergen disclosures.",
  });
}

async function TermsContent() {
  const pageData = await fetchPage("terms");
  const legalContent =
    pageData && pageData !== "not_found"
      ? (pageData.cms_sections?.legal_content?.content as
          | {
              clauses?: Array<{
                number?: string;
                title?: string;
                summary?: string;
                points?: string[];
              }>;
            }
          | undefined)
      : undefined;
  const sections =
    Array.isArray(legalContent?.clauses) && legalContent.clauses.length > 0
      ? legalContent.clauses.map((c, idx) => ({
          id: `terms-${c.number || idx + 1}`,
          number: c.number || String(idx + 1).padStart(2, "0"),
          title: c.title || "",
          summary: c.summary || "",
          points: Array.isArray(c.points) ? c.points : [],
        }))
      : TERMS_SECTIONS;

  return <TermsSection sections={sections} />;
}

export default function TermsPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={TERMS_META.eyebrow}
        title={TERMS_META.title}
        subtitle={TERMS_META.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
        imageSrc="/images/category/Party-Platters.jpg"
        imageAlt="Catering hospitality service"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading terms of service...
          </div>
        }
      >
        <TermsContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
