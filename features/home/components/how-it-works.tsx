import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { steps } from "@/features/home/data/steps";

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-muted/40">
      <Reveal>
        <SectionHeading
          eyebrow="How it works"
          title="Three steps to a budget that actually holds"
        />
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 100} className="flex flex-col gap-3">
            <span className="font-heading text-sm font-semibold text-primary">
              {step.number}
            </span>
            <h3 className="text-lg font-medium">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
