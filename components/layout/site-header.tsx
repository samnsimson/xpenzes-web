import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-sm">
            <Container className="flex h-16 items-center justify-between">
                <Logo />
                <MainNav />
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button render={<Link href="/pricing" />} nativeButton={false} className="hidden sm:inline-flex">
                        Get started
                    </Button>
                    <div className="md:hidden">
                        <MobileNav />
                    </div>
                </div>
            </Container>
        </header>
    );
}
