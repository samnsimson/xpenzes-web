import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "");

export type BillingCadence = "monthly" | "yearly";

export function priceIdForCadence(cadence: BillingCadence): string {
    const yarlyPriceId = process.env.STRIPE_PRICE_ID_YEARLY;
    const monthlyPriceId = process.env.STRIPE_PRICE_ID_MONTHLY;
    const priceId = cadence === "yearly" ? yarlyPriceId : monthlyPriceId;
    if (!priceId) throw new Error(`Missing Stripe price id env var for cadence "${cadence}"`);
    return priceId;
}
