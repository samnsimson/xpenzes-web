import type { Metadata } from "next";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { PricingTable } from "@/features/pricing/components/pricing-table";
import { PricingFaq } from "@/features/pricing/components/pricing-faq";

export const metadata: Metadata = {
    title: "Pricing",
    description: "Xpenzes is free to use, with a Pro plan for unlimited history and early access to new features.",
};

export default function PricingPage() {
    return (
        <Section>
            <SectionHeading
                eyebrow="Pricing"
                title="Simple pricing, no surprises"
                description="Start free. Upgrade to Pro whenever you want your full transaction history and first access to what's next."
            />
            <div className="mt-12">
                <PricingTable />
            </div>
            <PricingFaq />
        </Section>
    );
}
