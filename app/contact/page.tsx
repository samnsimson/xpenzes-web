import type { Metadata } from "next";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactCard } from "@/features/contact/components/contact-card";

export const metadata: Metadata = {
    title: "Contact",
    description: "Get in touch with the Xpenzes team.",
};

export default function ContactPage() {
    return (
        <Section>
            <SectionHeading
                eyebrow="Contact"
                title="We'd like to hear from you"
                description="Whether it's a question, feedback, or you just want to know when Xpenzes ships — this is the fastest way to reach us."
            />
            <div className="mt-12">
                <ContactCard />
            </div>
        </Section>
    );
}
