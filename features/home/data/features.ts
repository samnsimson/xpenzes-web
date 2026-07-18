import { Radar, Wallet, PiggyBank, LineChart } from "lucide-react";
import type { Feature } from "@/types";

export const features: Feature[] = [
    {
        icon: Wallet,
        title: "Unified transactions",
        description: "Income and expenses live in one model — single or recurring, categorized, dated, and searchable. No separate ledgers to reconcile.",
    },
    {
        icon: PiggyBank,
        title: "Budgets with proactive alerts",
        description: "Set a monthly limit per category and get warned at 80% and 100% before you overspend, not after.",
    },
    {
        icon: Radar,
        title: "Spend Radar",
        description:
            "A single view that normalizes every recurring transaction into a monthly-equivalent total, so you see what you're committed to spending — not just what already happened.",
    },
    {
        icon: LineChart,
        title: "Analytics",
        description: "Category breakdowns and financial health summaries that turn raw transactions into a clear picture of your habits.",
    },
];
