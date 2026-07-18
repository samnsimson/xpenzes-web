import { PlanCard } from "@/features/pricing/components/plan-card";
import { pricingPlans } from "@/features/pricing/data/plans";

export function PricingTable() {
    return (
        <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {pricingPlans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} />
            ))}
        </div>
    );
}
