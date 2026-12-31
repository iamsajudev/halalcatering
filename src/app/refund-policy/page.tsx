import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { RefundPolicySection } from "@/components/sections/RefundPolicySection";
import {
  REFUND_POLICY_META,
  REFUND_POLICY_SECTIONS,
} from "@/data/refund-policy";
import { buildPageMetadata, fetchPage } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("refund-policy");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "Refund Policy",
    description:
      "Review deposits, cancellation windows, headcount lock rules, rescheduling credits, and claim timelines.",
  });
}

async function RefundContent() {
  const pageData = await fetchPage("refund-policy");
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
          id: `refund-${c.number || idx + 1}`,
          number: c.number || String(idx + 1).padStart(2, "0"),
          title: c.title || "",
          summary: c.summary || "",
          points: Array.isArray(c.points) ? c.points : [],
        }))
      : REFUND_POLICY_SECTIONS;

  return <RefundPolicySection sections={sections} />;
}

export default function RefundPolicyPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={REFUND_POLICY_META.eyebrow}
        title={REFUND_POLICY_META.title}
        subtitle={REFUND_POLICY_META.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Refund Policy" },
        ]}
        imageSrc="/images/category/Party-Platters.jpg"
        imageAlt="Catering hospitality service"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading refund policy...
          </div>
        }
      >
        <RefundContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
