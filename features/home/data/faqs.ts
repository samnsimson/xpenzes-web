import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
    {
        question: "Is Xpenzes free to use?",
        answer: "Yes. The free plan covers unified transactions, budgets with proactive alerts, Spend Radar, and analytics, with 90 days of transaction history. Pro removes the history limit and unlocks upcoming features as they ship.",
    },
    {
        question: "What platforms is Xpenzes available on?",
        answer: "Xpenzes is a mobile app. It's currently in development — join the list on the Contact page to be notified when it's available.",
    },
    {
        question: "How is my data kept in sync across devices?",
        answer: "Every transaction, budget, and account change is stored server-side and tied to your account, so signing in on a new device picks up right where you left off.",
    },
    {
        question: "What is Spend Radar?",
        answer: "Spend Radar aggregates every recurring transaction — subscriptions, bills, installments — into a single normalized monthly total, so you can see what you're committed to spending each month, not just what you've already spent.",
    },
    {
        question: "Can I split bills with other people?",
        answer: "Bill splitting is on the roadmap. It's inherently multi-user, so it's being designed around Xpenzes' account system rather than bolted on.",
    },
];
