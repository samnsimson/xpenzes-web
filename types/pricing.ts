export interface PricingPlan {
    id: string;
    name: string;
    price: string;
    cadence: string;
    description: string;
    cta: string;
    ctaHref: string;
    highlighted?: boolean;
    features: string[];
}
