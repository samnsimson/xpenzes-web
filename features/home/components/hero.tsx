import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/shared/section";
import { HeroMockup } from "@/features/home/components/hero-mockup";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
    // pt matches Section's default py-16 sm:py-24 exactly; pb-4 adds the
    // extra 1rem needed to reach pb-20/sm:pb-28 total.
    return (
        <Section className="pb-4">
            <div className="grid items-center gap-16 lg:grid-cols-2">
                <div className="animate-hero-in flex flex-col items-start gap-6">
                    <Badge variant="secondary">Now in development</Badge>
                    <h1 className="text-balance font-heading text-4xl font-semibold tracking-tight sm:text-5xl">{siteConfig.tagline}</h1>
                    <p className="text-balance max-w-lg text-lg text-muted-foreground">{siteConfig.description}</p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button size="lg" className="hover-scale" render={<Link href="/pricing" />} nativeButton={false}>
                            See pricing
                            <ArrowRight data-icon="inline-end" />
                        </Button>
                        <Button size="lg" variant="outline" className="hover-scale" render={<Link href="/#features" />} nativeButton={false}>
                            Explore features
                        </Button>
                    </div>
                </div>
                <div className="animate-hero-in-delayed flex justify-center lg:justify-end">
                    <HeroMockup />
                </div>
            </div>
        </Section>
    );
}
