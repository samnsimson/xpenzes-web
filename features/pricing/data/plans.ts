import type { PricingPlan } from "@/types";

export const pricingPlans: PricingPlan[] = [
    {
        id: "free",
        name: "Free",
        price: "$0",
        cadence: "forever",
        description: "Everything you need to track spending and stay on budget.",
        cta: "Get started",
        ctaHref: "/contact",
        features: [
            "Unified income & expense transactions",
            "Budgets with 80% / 100% alerts",
            "Spend Radar recurring-spend view",
            "Category & trend analytics",
            "90 days of transaction history",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        price: "$4.99",
        cadence: "per month",
        description: "For anyone who wants the full history and what's next.",
        cta: "Join the waitlist",
        ctaHref: "/contact",
        highlighted: true,
        features: [
            "Everything in Free",
            "Unlimited transaction history",
            "Priority access to new features",
            "Bill splitting (when it ships)",
            "Low-friction quick capture (when it ships)",
        ],
    },
];
