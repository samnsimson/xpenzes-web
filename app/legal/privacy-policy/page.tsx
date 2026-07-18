import type { Metadata } from "next";
import { LegalPageLayout } from "@/features/legal/components/legal-page-layout";
import { privacyPolicy } from "@/features/legal/data/privacy-policy";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Xpenzes collects, uses, and protects your data.",
};

export default function PrivacyPolicyPage() {
    return <LegalPageLayout document={privacyPolicy} />;
}
