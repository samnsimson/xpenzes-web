import { Section } from "@/components/shared/section";
import type { LegalDocument } from "@/types";

export function LegalPageLayout({ document }: { document: LegalDocument }) {
    // pt/pb at mobile already match Section's default py-16; sm:-my-4 pulls
    // back the extra 1rem Section's sm:py-24 adds, to reach sm:py-20 total.
    return (
        <Section className="max-w-3xl sm:-my-4">
            <div className="flex flex-col gap-2 border-b border-border/60 pb-8">
                <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{document.title}</h1>
                <p className="text-sm text-muted-foreground">Last updated {document.lastUpdated}</p>
            </div>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">{document.intro}</p>
            <div className="mt-10 flex flex-col gap-10">
                {document.sections.map((section) => (
                    <div key={section.heading} className="flex flex-col gap-3">
                        <h2 className="font-heading text-xl font-medium tracking-tight">{section.heading}</h2>
                        {section.body.map((paragraph, index) => (
                            <p key={index} className="text-sm leading-relaxed text-muted-foreground">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                ))}
            </div>
        </Section>
    );
}
