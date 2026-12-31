import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { PrivacyPolicySection } from "@/components/sections/PrivacyPolicySection";
import {
  PRIVACY_POLICY_META,
  PRIVACY_POLICY_SECTIONS,
} from "@/data/privacy-policy";
import { buildPageMetadata, fetchPage } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await fetchPage("privacy");
  const seo = pageData && pageData !== "not_found" ? pageData.seo : undefined;
  return buildPageMetadata(seo, {
    title: "Privacy Policy",
    description:
      "Learn how inquiry details, dietary preferences, cookies, and analytics are handled and how to submit privacy requests.",
  });
}

async function PrivacyContent() {
  const pageData = await fetchPage("privacy");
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
          id: `privacy-${c.number || idx + 1}`,
          number: c.number || String(idx + 1).padStart(2, "0"),
          title: c.title || "",
          summary: c.summary || "",
          points: Array.isArray(c.points) ? c.points : [],
        }))
      : PRIVACY_POLICY_SECTIONS;

  return <PrivacyPolicySection sections={sections} />;
}

export default function PrivacyPage() {
  return (
    <div className="bg-bg text-ink">
      <PageHeader
        eyebrow={PRIVACY_POLICY_META.eyebrow}
        title={PRIVACY_POLICY_META.title}
        subtitle={PRIVACY_POLICY_META.subtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        imageSrc="/images/category/Party-Platters.jpg"
        imageAlt="Catering hospitality service"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-ink-muted sm:px-6 lg:px-8">
            Loading privacy policy...
          </div>
        }
      >
        <PrivacyContent />
      </Suspense>

      <EveningCtaBanner />
    </div>
  );
}
