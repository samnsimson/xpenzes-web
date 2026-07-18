"use client";

import { useEffect } from "react";

/**
 * Redirects back into the Xpenzes app once the success page has had a
 * moment to render. The app opens this checkout flow via
 * flutter_web_auth_2 (ASWebAuthenticationSession/Custom Tabs), which
 * watches for navigation to the `xpenzes://` scheme and auto-dismisses
 * the in-app browser the instant it sees it — no user action needed.
 * The delay just lets the confirmation message be visible for a beat
 * before that handoff happens.
 */
export function AppReturnRedirect({ scheme }: { scheme: string }) {
    useEffect(() => {
        const id = setTimeout(() => {
            window.location.href = scheme;
        }, 1200);
        return () => clearTimeout(id);
    }, [scheme]);

    return null;
}
