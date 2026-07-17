<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project context

See `docs/PROJECT.md` for the full picture: what Xpenzes is, the other
two repos in the product (`xpenzes-app` — Flutter mobile client,
`xpenzes-svc` — FastAPI backend), and this repo's role as the public
marketing/landing site (no backend/auth dependency). Read it before
making content or structural changes here.

# Commit once changes are verified

Once a task's changes are complete and actually verified — `bunx tsc
--noEmit` / `bun run lint` is clean, and/or the behavior was exercised
for real (dev server, a smoke test) rather than assumed to work —
commit them without waiting to be asked each time. Use your judgment on
commit boundaries (one logical commit per task, split further if the
diff naturally covers more than one concern) and write the message the
same way you always do. This does not extend to pushing to a remote —
that still needs an explicit ask.
