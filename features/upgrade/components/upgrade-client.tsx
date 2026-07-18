"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BillingCadence } from "@/lib/stripe";

const CADENCE_DETAILS: Record<BillingCadence, { price: string; period: string; billedAs: string }> = {
    monthly: { price: "$4.99", period: "/month", billedAs: "Billed monthly" },
    yearly: {
        price: "$39.99",
        period: "/year",
        billedAs: "Billed yearly — save 33%",
    },
};

const FEATURES = [
    "Cloud backup & sync across devices",
    "Unlimited transaction history",
    "Advanced analytics & insights",
    "Priority customer support",
    "Export data anytime",
];

interface UpgradeClientProps {
    token: string;
    initialCadence: BillingCadence;
    email: string;
}

export function UpgradeClient({ token, initialCadence, email }: UpgradeClientProps) {
    const [cadence, setCadence] = useState<BillingCadence>(initialCadence);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleCheckout() {
        setIsSubmitting(true);
        setError(null);
        try {
            const response = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, plan: cadence }),
            });
            const data = await response.json();
            if (!response.ok || !data.url) {
                throw new Error(data.error ?? "Something went wrong. Please try again.");
            }
            window.location.href = data.url;
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
            setIsSubmitting(false);
        }
    }

    const details = CADENCE_DETAILS[cadence];

    return (
        <div className="mx-auto flex max-w-md flex-col gap-8">
            <div className="flex flex-col items-center gap-2 text-center">
                <Badge variant="secondary">Upgrade to Pro</Badge>
                <h1 className="text-balance font-heading text-3xl font-semibold tracking-tight">Unlock the full Xpenzes experience</h1>
                <p className="text-sm text-muted-foreground">Paying as {email}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-full border border-border bg-muted p-1">
                {(["monthly", "yearly"] as const).map((option) => (
                    <button
                        key={option}
                        type="button"
                        onClick={() => setCadence(option)}
                        className={cn(
                            "rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors",
                            cadence === option ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                        )}
                    >
                        {option}
                    </button>
                ))}
            </div>

            <Card className="hover-lift">
                <CardHeader>
                    <CardTitle className="text-base">Xpenzes Pro</CardTitle>
                    <CardDescription>{details.billedAs}</CardDescription>
                    <p className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl font-semibold tracking-tight">{details.price}</span>
                        <span className="text-sm text-muted-foreground">{details.period}</span>
                    </p>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <ul className="flex flex-col gap-2">
                        {FEATURES.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {error ? <p className="text-center text-sm text-destructive">{error}</p> : null}

            <Button size="lg" className="hover-scale" onClick={handleCheckout} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
                Continue to secure checkout
            </Button>
        </div>
    );
}
