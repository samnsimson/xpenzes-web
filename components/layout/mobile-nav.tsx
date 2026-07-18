import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { mainNavLinks } from "@/lib/site-config";

export function MobileNav() {
    return (
        <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
                <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-xs">
                <SheetHeader>
                    <SheetTitle>
                        <Logo />
                    </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-6">
                    {mainNavLinks.map((link) => (
                        <SheetClose
                            key={link.href}
                            render={<Link href={link.href} />}
                            className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                        >
                            {link.label}
                        </SheetClose>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    );
}
