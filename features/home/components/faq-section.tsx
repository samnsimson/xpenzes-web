import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { faqs } from "@/features/home/data/faqs";

export function FaqSection() {
    return (
        <Section id="faq" className="relative">
            {/* Bleeds edge-to-edge and into Section's own py-16 sm:py-24, since
          Section applies className to the max-w-6xl Container, not the
          full-width <section>. */}
            <div aria-hidden className="absolute inset-x-1/2 -top-16 -bottom-16 -z-10 w-screen -translate-x-1/2 bg-muted/40 sm:-top-24 sm:-bottom-24" />
            <Reveal>
                <SectionHeading eyebrow="FAQ" title="Common questions" />
            </Reveal>
            <Reveal delay={100} className="mx-auto mt-12 max-w-2xl">
                <Accordion defaultValue={[faqs[0].question]}>
                    {faqs.map((faq) => (
                        <AccordionItem key={faq.question} value={faq.question}>
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </Reveal>
        </Section>
    );
}
