import type { LegalDocument } from "@/types";
import { siteConfig } from "@/lib/site-config";

export const cookiePolicy: LegalDocument = {
    title: "Cookie Policy",
    lastUpdated: "July 16, 2026",
    intro: "This site keeps cookie and local-storage use to the minimum needed to make the site work. Here's exactly what's stored and why.",
    sections: [
        {
            heading: "What we use today",
            body: [
                "Theme preference: if you switch between light and dark mode, that choice is saved in your browser's local storage so the site remembers it on your next visit. This is not a tracking mechanism and isn't shared with anyone.",
                "We do not currently use analytics, advertising, or third-party tracking cookies on this website.",
            ],
        },
        {
            heading: "The Xpenzes app",
            body: [
                "The mobile app uses a session token to keep you signed in, stored securely on your device. This is functionally required for the app to work and isn't a tracking cookie in the web sense.",
            ],
        },
        {
            heading: "If this changes",
            body: ["If we add analytics or other non-essential cookies in the future, we'll update this page and, where required, ask for your consent first."],
        },
        {
            heading: "Managing local storage",
            body: [
                "You can clear local storage at any time through your browser's settings. Doing so will simply reset your theme preference back to your system default.",
            ],
        },
        {
            heading: "Contact",
            body: [`Questions about this policy can be sent to ${siteConfig.contactEmail}.`],
        },
    ],
};
