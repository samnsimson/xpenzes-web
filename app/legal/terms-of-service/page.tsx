import type { Metadata } from "next";
import { LegalPageLayout } from "@/features/legal/components/legal-page-layout";
import { termsOfService } from "@/features/legal/data/terms-of-service";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "The terms that govern your use of Xpenzes.",
};

export default function TermsOfServicePage() {
    return <LegalPageLayout document={termsOfService} />;
}
