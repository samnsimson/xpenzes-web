import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FeatureCard } from "@/features/home/components/feature-card";
import { features } from "@/features/home/data/features";

export function FeaturesGrid() {
    return (
        <Section id="features">
            <Reveal>
                <SectionHeading
                    eyebrow="Features"
                    title="Everything a real budget needs"
                    description="Xpenzes isn't just a ledger. It's built around the moments where expense tracking usually falls apart: recurring spend, budget drift, and not knowing where you stand."
                />
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature, index) => (
                    <Reveal key={feature.title} delay={index * 80}>
                        <FeatureCard {...feature} />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
