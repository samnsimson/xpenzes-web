export interface CheckoutHandoff {
  token: string;
  user_id: string;
  email: string;
  created_at: string;
  expires_at: string;
}

/**
 * Resolves a checkout handoff token minted by xpenzes-svc (the app calls
 * POST /checkout/handoff before redirecting here). The token itself is
 * the credential — no separate auth header — so identity is never
 * trusted from client-supplied query params, only from this lookup.
 */
export async function resolveCheckoutHandoff(
  token: string
): Promise<CheckoutHandoff | null> {
  const baseUrl = process.env.SVC_API_URL;
  if (!baseUrl) {
    throw new Error("Missing SVC_API_URL env var");
  }

  const response = await fetch(
    `${baseUrl}/checkout/handoff/${encodeURIComponent(token)}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`Failed to resolve checkout handoff: ${response.status}`);
  }
  return response.json();
}
