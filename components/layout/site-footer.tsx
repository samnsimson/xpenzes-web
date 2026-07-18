import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { footerLinkGroups, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-border/60">
            <Container className="flex flex-col gap-12 py-12 sm:py-16">
                <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
                    <div className="flex max-w-xs flex-col gap-3">
                        <Logo />
                        <p className="text-sm text-muted-foreground">{siteConfig.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                        {footerLinkGroups.map((group) => (
                            <div key={group.title} className="flex flex-col gap-3">
                                <h3 className="text-sm font-medium">{group.title}</h3>
                                <ul className="flex flex-col gap-2">
                                    {group.links.map((link) => (
                                        <li key={link.href}>
                                            <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="text-xs text-muted-foreground">
                    &copy; {year} {siteConfig.name}. All rights reserved.
                </p>
            </Container>
        </footer>
    );
}
