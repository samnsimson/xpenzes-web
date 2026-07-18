import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { pricingPlans } from "@/features/pricing/data/plans";

export function PricingTeaser() {
    return (
        <Section>
            <Reveal>
                <SectionHeading
                    eyebrow="Pricing"
                    title="Start free, upgrade when you outgrow it"
                    description="Two plans. No surprises — see the full breakdown on the pricing page."
                />
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:max-w-2xl sm:mx-auto">
                {pricingPlans.map((plan, index) => (
                    <Reveal key={plan.id} delay={index * 100}>
                        <Card className={cn("hover-lift", plan.highlighted && "ring-2 ring-primary")}>
                            <CardHeader>
                                <CardTitle className="text-base">{plan.name}</CardTitle>
                                <CardDescription>{plan.description}</CardDescription>
                                <p className="mt-2 flex items-baseline gap-1">
                                    <span className="text-2xl font-semibold tracking-tight">{plan.price}</span>
                                    <span className="text-sm text-muted-foreground">/{plan.cadence}</span>
                                </p>
                            </CardHeader>
                            <CardContent className="flex flex-col gap-4">
                                <ul className="flex flex-col gap-2">
                                    {plan.features.slice(0, 3).map((feature) => (
                                        <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </Reveal>
                ))}
            </div>
            <div className="mt-10 flex justify-center">
                <Button variant="outline" render={<Link href="/pricing" />} nativeButton={false}>
                    Compare plans in detail
                    <ArrowRight data-icon="inline-end" />
                </Button>
            </div>
        </Section>
    );
}
