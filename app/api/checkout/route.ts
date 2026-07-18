import { NextResponse } from "next/server";
import { priceIdForCadence, stripe, type BillingCadence } from "@/lib/stripe";
import { resolveCheckoutHandoff } from "@/lib/svc-client";

function isCadence(value: unknown): value is BillingCadence {
    return value === "monthly" || value === "yearly";
}

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);
    const token = body?.token;
    const plan = body?.plan;

    if (typeof token !== "string" || !isCadence(plan)) {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Re-resolve the token server-side rather than trusting any user
    // identity the client might have echoed back — the token is the only
    // thing we trust.
    const handoff = await resolveCheckoutHandoff(token);
    if (!handoff) {
        return NextResponse.json({ error: "Checkout link is invalid or has expired." }, { status: 404 });
    }

    const origin = request.headers.get("origin") ?? new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: priceIdForCadence(plan), quantity: 1 }],
        client_reference_id: handoff.user_id,
        customer_email: handoff.email,
        success_url: `${origin}/upgrade/success`,
        cancel_url: `${origin}/upgrade?token=${encodeURIComponent(token)}&plan=${plan}`,
    });

    if (!session.url) {
        return NextResponse.json({ error: "Failed to create checkout session." }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
}
