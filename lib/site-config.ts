import type { FooterLinkGroup, NavLink } from "@/types";

export const siteConfig = {
    name: "Xpenzes",
    tagline: "Know where your money is going before it's gone.",
    description:
        "Xpenzes is a smart expense tracker that turns your transactions into budgets, recurring-spend forecasts, and proactive alerts — so you're never surprised by your own money.",
    url: "https://xpenzes.app",
    contactEmail: "hello@xpenzes.app",
};

export const mainNavLinks: NavLink[] = [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
];

export const footerLinkGroups: FooterLinkGroup[] = [
    {
        title: "Product",
        links: [
            { label: "Features", href: "/#features" },
            { label: "How it works", href: "/#how-it-works" },
            { label: "Pricing", href: "/pricing" },
            { label: "FAQ", href: "/#faq" },
        ],
    },
    {
        title: "Company",
        links: [{ label: "Contact", href: "/contact" }],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/legal/privacy-policy" },
            { label: "Terms of Service", href: "/legal/terms-of-service" },
            { label: "Cookie Policy", href: "/legal/cookie-policy" },
        ],
    },
];
