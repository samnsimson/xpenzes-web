import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Section } from "@/components/shared/section";
import { AppReturnRedirect } from "@/features/upgrade/components/app-return-redirect";

export const metadata: Metadata = {
    title: "You're all set",
};

export default function UpgradeSuccessPage() {
    // Section already applies py-16 sm:py-24 to the outer <section>;
    // this adds the extra 1rem needed to reach py-20/sm:py-28 total.
    return (
        <Section className="py-4 text-center">
            <AppReturnRedirect scheme="xpenzes://checkout/success" />
            <div className="animate-hero-in mx-auto flex max-w-md flex-col items-center gap-4">
                <CheckCircle2 className="size-12 text-primary" />
                <h1 className="text-balance font-heading text-3xl font-semibold tracking-tight">You&rsquo;re on Xpenzes Pro</h1>
                <p className="text-muted-foreground">
                    Payment successful. Taking you back to the Xpenzes app automatically — your account updates within a few seconds.
                </p>
            </div>
        </Section>
    );
}
