import type { LegalDocument } from "@/types";
import { siteConfig } from "@/lib/site-config";

export const privacyPolicy: LegalDocument = {
    title: "Privacy Policy",
    lastUpdated: "July 16, 2026",
    intro: "This policy explains what information Xpenzes collects, why we collect it, and how it's handled. It applies to this website and the Xpenzes mobile app once it becomes available.",
    sections: [
        {
            heading: "Information we collect",
            body: [
                "Account information: your email address, used to sign you in via one-time passcode and to identify your account.",
                "Financial data you enter: transactions (income and expenses), categories, amounts, dates, notes, and budgets you create inside the app. This data is provided directly by you — Xpenzes does not connect to bank accounts or read financial data from any external source.",
                "Usage information: basic technical data such as device type and app version, used to diagnose issues and keep the service reliable.",
            ],
        },
        {
            heading: "How we use your information",
            body: [
                "To operate your account: authenticating you, syncing your transactions and budgets across devices, and computing the analytics and alerts you see in the app.",
                "To communicate with you: service notices, security alerts, and — only if you've asked to be notified — updates about product availability.",
                "We do not sell your personal or financial data, and we do not use it to serve third-party advertising.",
            ],
        },
        {
            heading: "How your data is stored",
            body: [
                "Account authentication and the underlying database are provided by Supabase, which acts as our infrastructure processor. Data is encrypted in transit and access to the database is restricted to what the Xpenzes backend service needs to operate.",
                "Your session is authenticated using a signed token; every request the app makes is scoped to your account only.",
            ],
        },
        {
            heading: "Your rights",
            body: [
                "You can request a copy of the data associated with your account, ask us to correct inaccurate data, or request deletion of your account and associated data.",
                `To exercise any of these rights, contact us at ${siteConfig.contactEmail}.`,
            ],
        },
        {
            heading: "Data retention",
            body: [
                "On the Free plan, the app displays up to 90 days of transaction history at a time — this is a product feature, not a deletion policy; your full history is retained on our servers.",
                "If you delete your account, your data is removed from active systems within a reasonable period, except where we're required to retain records for legal or security purposes.",
            ],
        },
        {
            heading: "Children's privacy",
            body: ["Xpenzes is not directed at children under 16, and we do not knowingly collect information from them."],
        },
        {
            heading: "Changes to this policy",
            body: ["If we make material changes to this policy, we'll update the date at the top of this page and, where appropriate, notify you directly."],
        },
        {
            heading: "Contact",
            body: [`Questions about this policy or your data can be sent to ${siteConfig.contactEmail}.`],
        },
    ],
};
