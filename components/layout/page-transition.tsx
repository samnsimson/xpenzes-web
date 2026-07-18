"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

function FadeIn({ children }: { children: React.ReactNode }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
    }, []);

    return (
        <div
            className={cn(
                "transition-all duration-300 ease-out motion-reduce:transition-none",
                visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
        >
            {children}
        </div>
    );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    return <FadeIn key={pathname}>{children}</FadeIn>;
}
