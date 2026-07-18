# Xpenzes — Project Overview

This is the marketing/landing site for Xpenzes. It's one of three repos
that make up the product — this doc explains all three so changes here
are made with the full picture in mind.

## What Xpenzes is

Xpenzes is a smart expense-tracking mobile app. It tracks income and
expenses as a unified `transactions` model, and layers coaching-style
features on top of that data:

- **Transactions** — single/recurring income & expense entries (type,
  title, amount, category, date, notes, recurrence).
- **Budgets with proactive alerts** — per-category monthly limits with
  in-app 80%/100% threshold warnings.
- **Spend Radar** — a dedicated view aggregating all recurring
  transactions into a normalized monthly-equivalent total, so users see
  what they're committed to spending, not just what already happened.
- **Analytics** — category breakdowns, financial health summaries.
- **Onboarding / Account** — currency preference, income sources, user
  profile.

Feature roadmap and rationale live in the app repo
(`xpenzes-app/docs/feature-scope/`: `spend-radar.md`, `budget-alerts.md`,
`low-friction-capture.md`, `bill-splitting.md`).

## The three repos

- **`xpenzes-app`** — the product itself. A Flutter mobile app, thin
  client only: no local database, no client-side business logic. State
  management is Riverpod, but every provider (`auth`, `transactions`,
  `budgets`, `spend_radar`, `analytics`) fetches from `xpenzes-svc`.
  Auth is passwordless email OTP via `supabase_flutter`.
- **`xpenzes-svc`** — the backend. A FastAPI + SQLModel service backed
  by Postgres (via Supabase, `asyncpg`), reached at `API_BASE_URL` by
  the Flutter app. Owns all business logic: transactions, budgets,
  spend-radar aggregation, analytics, auth (Supabase JWT verification
  via JWKS). Strictly layered — `Router → Service → Repository →
  Model`, with pure computation split out into `Calculator` classes.
  See `xpenzes-svc/docs/PROJECT.md` and `xpenzes-svc/AGENTS.md` for the
  full architecture and binding conventions.
- **`xpenzes-web`** (this repo) — the public marketing/landing site for
  Xpenzes. Next.js (App Router) + Tailwind, deployed as a static/SSR
  site. Minimal backend dependency: calls `xpenzes-svc` once (`GET
  /checkout/handoff/:token`) to resolve checkout tokens in the upgrade
  flow. No Supabase auth (that's app-only), no shared business logic
  with the app. Its job is to explain the product and drive
  installs/signups; content (feature descriptions, positioning) should
  stay consistent with what `xpenzes-app`'s feature-scope docs describe
  as shipped vs. not started.

## Current implementation status (this repo)

Bootstrapped via `create-next-app` (App Router, TypeScript, Tailwind
CSS v4, ESLint, Bun as package manager). Full marketing site
implemented with product content across multiple pages:

- **`features/home/`** — Hero, features grid, how-it-works, pricing
  teaser, FAQ, CTA sections
- **`/pricing`** — Full pricing page with Free/Pro tiers
- **`/upgrade`** — Stripe Checkout integration (receives handoff token
  from app via `GET /checkout/handoff/{token}`, creates Checkout
  Session with `client_reference_id`)
- **`/contact`** — Contact form
- **`/legal/*`** — Terms of Service, Privacy Policy, Cookie Policy
- **`app/api/checkout/route.ts`** — Server-side Stripe Checkout Session
  creation (Next.js Route Handler)

UI is [shadcn/ui](https://ui.shadcn.com) (`components.json`), configured
`base-luma` style on a `zinc` base color, `lucide-react` icons, RSC
enabled. Components are vendored as source into `components/ui/` (60
installed — the full catalog: forms, overlays, navigation, charts,
chat primitives, etc.) rather than pulled in as a package, so they're
edited in place like any other project code. Supporting dirs: `lib/`
(`cn()` utility, `site-config.ts`), `hooks/`, `types/`, `components/shared/`.
Primitives are `@base-ui/react` (per `components.json`'s `base-luma`
style — not Radix); check a component's `base` field via `npx
shadcn@latest info` before assuming `asChild` (Radix) vs `render` (Base
UI) prop conventions.

An AI agent skill for shadcn/ui is installed at
`.agents/skills/shadcn/` (mirrored to `.claude/skills/shadcn/`, tracked
in `skills-lock.json`) — it teaches agents the CLI workflow (`npx
shadcn@latest add/search/docs/view`), composition rules (`FieldGroup`+
`Field` for forms, semantic color tokens over raw Tailwind colors,
`gap-*` over `space-*`, etc.), and preset/update workflows. See
`.agents/skills/shadcn/SKILL.md` for the full rule set — it governs how
UI should be built in this repo going forward.

**Known gaps / next steps:**
- No deployment target configured (Vercel is the default assumption
  given the tooling, but nothing is wired up yet).
