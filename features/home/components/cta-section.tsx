import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";

export function CtaSection() {
    return (
        <Section>
            <Reveal className="flex flex-col items-center gap-6 rounded-4xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
                <h2 className="text-balance font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Get notified when Xpenzes launches</h2>
                <p className="max-w-xl text-balance text-primary-foreground/80">
                    We&rsquo;re finishing the app now. Reach out and we&rsquo;ll let you know the moment it&rsquo;s ready to download.
                </p>
                <Button size="lg" variant="secondary" className="hover-scale" render={<Link href="/contact" />} nativeButton={false}>
                    Get in touch
                    <ArrowRight data-icon="inline-end" />
                </Button>
            </Reveal>
        </Section>
    );
}
