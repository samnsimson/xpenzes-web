import type { Metadata } from "next";
import { Section } from "@/components/shared/section";
import { UpgradeClient } from "@/features/upgrade/components/upgrade-client";
import { resolveCheckoutHandoff } from "@/lib/svc-client";

export const metadata: Metadata = {
  title: "Upgrade to Pro",
};

interface UpgradePageProps {
  searchParams: Promise<{ token?: string; plan?: string }>;
}

export default async function UpgradePage({ searchParams }: UpgradePageProps) {
  const { token, plan } = await searchParams;

  const handoff = token ? await resolveCheckoutHandoff(token) : null;

  if (!token || !handoff) {
    return (
      <Section className="py-20 text-center sm:py-28">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          This link has expired
        </h1>
        <p className="mt-3 text-muted-foreground">
          Head back to the Xpenzes app and try upgrading again.
        </p>
      </Section>
    );
  }

  return (
    <Section className="py-20 sm:py-28">
      <UpgradeClient
        token={token}
        initialCadence={plan === "yearly" ? "yearly" : "monthly"}
        email={handoff.email}
      />
    </Section>
  );
}
