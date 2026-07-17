import { Hero } from "@/features/home/components/hero";
import { FeaturesGrid } from "@/features/home/components/features-grid";
import { HowItWorks } from "@/features/home/components/how-it-works";
import { PricingTeaser } from "@/features/home/components/pricing-teaser";
import { FaqSection } from "@/features/home/components/faq-section";
import { CtaSection } from "@/features/home/components/cta-section";

export default function Home() {
    return (
        <>
            <Hero />
            <FeaturesGrid />
            <HowItWorks />
            <PricingTeaser />
            <FaqSection />
            <CtaSection />
        </>
    );
}
