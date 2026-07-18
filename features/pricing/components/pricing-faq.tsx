import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { FaqItem } from "@/types";

const pricingFaqs: FaqItem[] = [
    {
        question: "What happens to my data after 90 days on the Free plan?",
        answer: "It stays safe — the 90-day limit only affects how far back you can browse history in the app. Upgrading to Pro unlocks your full history immediately, nothing is deleted.",
    },
    {
        question: "Can I switch between Free and Pro?",
        answer: "Yes, you'll be able to change plans at any time once billing is live. Until then, Pro access is granted manually to early testers.",
    },
    {
        question: "Do you offer refunds?",
        answer: "Once billing is live, Pro subscriptions will be refundable within 14 days of purchase if you're not satisfied. See the Terms of Service for the full policy.",
    },
];

export function PricingFaq() {
    return (
        <div className="mx-auto mt-16 max-w-2xl">
            <h2 className="mb-6 text-center font-heading text-2xl font-semibold tracking-tight">Pricing questions</h2>
            <Accordion defaultValue={[pricingFaqs[0].question]}>
                {pricingFaqs.map((faq) => (
                    <AccordionItem key={faq.question} value={faq.question}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}
