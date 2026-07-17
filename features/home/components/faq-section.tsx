import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { faqs } from "@/features/home/data/faqs";

export function FaqSection() {
  return (
    <Section id="faq" className="bg-muted/40">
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
