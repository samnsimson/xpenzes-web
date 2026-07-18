import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { steps } from "@/features/home/data/steps";

export function HowItWorks() {
    return (
        <Section id="how-it-works" className="relative">
            {/* Bleeds edge-to-edge and into Section's own py-16 sm:py-24, since
          Section applies className to the max-w-6xl Container, not the
          full-width <section>. */}
            <div aria-hidden className="absolute inset-x-1/2 -top-16 -bottom-16 -z-10 w-screen -translate-x-1/2 bg-muted/40 sm:-top-24 sm:-bottom-24" />
            <Reveal>
                <SectionHeading eyebrow="How it works" title="Three steps to a budget that actually holds" />
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
                {steps.map((step, index) => (
                    <Reveal key={step.number} delay={index * 100} className="flex flex-col gap-3">
                        <span className="font-heading text-sm font-semibold text-primary">{step.number}</span>
                        <h3 className="text-lg font-medium">{step.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
