import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/types";

export function PlanCard({ plan }: { plan: PricingPlan }) {
    return (
        <Card className={cn("flex flex-col", plan.highlighted && "ring-2 ring-primary")}>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{plan.name}</CardTitle>
                    {plan.highlighted ? <Badge>Most popular</Badge> : null}
                </div>
                <CardDescription>{plan.description}</CardDescription>
                <p className="mt-2 flex items-baseline gap-1">
                    <span className="text-3xl font-semibold tracking-tight">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">/{plan.cadence}</span>
                </p>
            </CardHeader>
            <CardContent className="flex-1">
                <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                            <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                            <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button className="w-full" variant={plan.highlighted ? "default" : "outline"} render={<Link href={plan.ctaHref} />} nativeButton={false}>
                    {plan.cta}
                </Button>
            </CardFooter>
        </Card>
    );
}
