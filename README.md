# xpenzes-web

Marketing and landing site for Xpenzes — a smart expense tracking app. This is a **marketing-only site** with minimal backend dependency: it calls `xpenzes-svc` once (`GET /checkout/handoff/:token`) to resolve checkout tokens in the upgrade flow. No Supabase auth (that's app-only). Otherwise pure content and UI.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (vendored into `components/ui/`), built on `@base-ui/react` primitives
- **Package Manager**: Bun (preferred)
- **TypeScript**: Strict mode enabled

See full product architecture in `docs/PROJECT.md`.

## Setup

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

**Verification:**
```bash
bunx tsc --noEmit    # typecheck — must pass
bun run lint         # ESLint — must be clean
```

## Project Structure

```
app/               # Next.js App Router pages
components/
  ├── ui/          # shadcn/ui components (vendored, Base UI primitives)
  └── ...          # Custom components
features/          # Feature-specific components
lib/               # Utilities, helpers
public/            # Static assets
```

## Adding UI Components

This project uses **shadcn/ui** with **@base-ui/react** primitives (not Radix). To add new components:

```bash
npx shadcn@latest add <component>
```

Check component docs for `render` vs `asChild` conventions — Base UI and Radix differ in some APIs.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in required values:

- `SVC_API_URL` — Base URL of xpenzes-svc (used to resolve checkout handoff tokens)
- `STRIPE_SECRET_KEY` — Stripe secret key (server-side only)
- `STRIPE_PRICE_ID_MONTHLY` — Stripe monthly price ID
- `STRIPE_PRICE_ID_YEARLY` — Stripe yearly price ID

No Supabase auth vars needed (that's app-only).

## Role in the Xpenzes Product

- **xpenzes-app** (Flutter): Mobile client, thin client calling xpenzes-svc
- **xpenzes-svc** (FastAPI): Backend API and business logic
- **xpenzes-web** (this repo): Marketing site, billing upgrade flow (`/upgrade` page)

**Billing flow**: User taps "Upgrade to Pro" in app → `POST /checkout/handoff` → redirects to `xpenzes-web/upgrade` → creates Stripe Checkout session → webhook to `xpenzes-svc` sets Pro status.

## Development Notes

- This is **Next.js 16** — APIs and conventions may differ from earlier versions. Check `node_modules/next/dist/docs/` or official Next.js docs before writing code.
- Do not add backend calls or Supabase auth to this repo — it's marketing-only by design.
- Content changes (copy, imagery, marketing features) should align with what's actually shipped in `xpenzes-svc` — see `../xpenzes-svc/docs/PROJECT.md` for feature status.
