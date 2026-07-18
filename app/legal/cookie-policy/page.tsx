import type { Metadata } from "next";
import { LegalPageLayout } from "@/features/legal/components/legal-page-layout";
import { cookiePolicy } from "@/features/legal/data/cookie-policy";

export const metadata: Metadata = {
    title: "Cookie Policy",
    description: "What cookies and local storage Xpenzes uses, and why.",
};

export default function CookiePolicyPage() {
    return <LegalPageLayout document={cookiePolicy} />;
}
