import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section";

export default function NotFound() {
    // Section already applies py-16 sm:py-24; py-16 sm:py-8 adds the
    // remainder needed to reach a uniform py-32 total at every size.
    return (
        <Section className="flex flex-col items-center gap-6 py-16 text-center sm:py-8">
            <p className="font-heading text-sm font-semibold text-primary">404</p>
            <h1 className="text-balance font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Page not found</h1>
            <p className="mx-auto max-w-md text-balance text-muted-foreground">The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.</p>
            <Button render={<Link href="/" />} nativeButton={false}>
                <ArrowLeft data-icon="inline-start" />
                Back to home
            </Button>
        </Section>
    );
}
