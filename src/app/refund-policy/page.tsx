import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { EveningCtaBanner } from "@/components/sections/EveningCtaBanner";
import { RefundPolicySection } from "@/components/sections/RefundPolicySection";
import { REFUND_POLICY_META, REFUND_POLICY_SECTIONS } from "@/data/refund-policy";

export const metadata: Metadata = {
    title: "Refund Policy | Catering & Hospitality",
    description:
        "Review deposits, cancellation windows, headcount lock rules, rescheduling credits, and claim timelines.",
};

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

            <RefundPolicySection sections={REFUND_POLICY_SECTIONS} />

            <EveningCtaBanner />
        </div>
    );
}