import Link from "next/link";
import { mainNavLinks } from "@/lib/site-config";

export function MainNav() {
    return (
        <nav className="hidden items-center gap-8 md:flex">
            {mainNavLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
    );
}
