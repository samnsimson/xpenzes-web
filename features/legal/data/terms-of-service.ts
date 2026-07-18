import type { LegalDocument } from "@/types";
import { siteConfig } from "@/lib/site-config";

export const termsOfService: LegalDocument = {
    title: "Terms of Service",
    lastUpdated: "July 16, 2026",
    intro: "These terms govern your use of Xpenzes — this website and the mobile app. By using either, you agree to them.",
    sections: [
        {
            heading: "Using Xpenzes",
            body: [
                "You must be at least 16 years old to create an account. You're responsible for the accuracy of the information you enter and for keeping access to your account secure.",
                "Xpenzes is a personal budgeting and expense-tracking tool. It does not provide financial, tax, or investment advice, and nothing in the app should be treated as such.",
            ],
        },
        {
            heading: "Your account",
            body: [
                "Access is granted via a one-time passcode sent to your email — there's no separate password to manage. You're responsible for any activity that happens under your account.",
                "We reserve the right to suspend or terminate accounts used in violation of these terms, to protect the integrity of the service, or to prevent abuse.",
            ],
        },
        {
            heading: "Free and Pro plans",
            body: [
                "Xpenzes offers a Free plan and a paid Pro plan. Feature availability for each plan is described on the Pricing page and may change as the product evolves; we'll give notice of material changes that affect existing subscribers.",
                "Pro subscriptions, once billing is live, will renew automatically until canceled. You can cancel at any time; access continues until the end of the current billing period.",
            ],
        },
        {
            heading: "Your data",
            body: [
                "You own the transaction and budget data you enter into Xpenzes. We process it to provide the service, as described in the Privacy Policy, and we don't claim any rights to it beyond that.",
            ],
        },
        {
            heading: "Acceptable use",
            body: [
                "You agree not to misuse the service — including attempting to access another user's data, reverse-engineering the app to bypass plan limits, or using the service for anything unlawful.",
            ],
        },
        {
            heading: "Disclaimers and limitation of liability",
            body: [
                'Xpenzes is provided "as is." We work to keep the service accurate and available, but we don\'t guarantee it will be uninterrupted or error-free.',
                "To the maximum extent permitted by law, Xpenzes is not liable for indirect, incidental, or consequential damages arising from your use of the service.",
            ],
        },
        {
            heading: "Changes to these terms",
            body: ["We may update these terms as the product changes. Continued use of Xpenzes after an update constitutes acceptance of the revised terms."],
        },
        {
            heading: "Contact",
            body: [`Questions about these terms can be sent to ${siteConfig.contactEmail}.`],
        },
    ],
};
