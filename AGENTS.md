# For AI coding agents — the Hawthorn Pest Control starter

A static website for a pest control company on the Service Business Engine
(`@profitstudio/service-business-engine` 1.0.0 from npm, pinned:
`service-business-engine.lock.json`). Vite 8 + React 19 + TypeScript, plain CSS.
The engine's own rules come first — read them in the installed package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Hawthorn Pest Control and its projects are demonstration content; the bundled
   photographs are real stock photographs (Pexels licence, PHOTOS.md), never
   presented as this business's work. Never generate photographs with AI, never
   add a visible stock credit or branding, never pair unrelated photos as a
   before and after. Never present them as real work,
   never invent reviews, ratings, certifications, years in business or
   guarantees. Demo data stays fictional (`.example`, drama-range numbers).
   Pest control especially: no fear-based copy (no disease scare words, no
   graphic infestation photographs), no “guaranteed eradication” or results
   in a set time, no health or safety claims about treatments, no 24/7 or
   emergency promise, no invented BPCA membership or qualifications.
   Honeybees go to a beekeeper, bumblebees are left alone, bats are protected
   and never removed or excluded, active bird nests are protected — those
   Field Key plates never get a booking button.
9. **The Field Key is data.** `src/site/fieldKey.ts` holds the couplets and
   plates (deterministic: the build and the browser render the same first
   state). A plate's `request.answers` names question keys and option ids of
   `src/site/niche.ts`, and only keys in `PREFILL_KEYS` are read from the
   address by the form — keep all three in step.
6. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
7. **Upgrading the engine** — README "Updating the engine"; always
   `npm run verify:engine` afterwards.
8. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
   uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
   form”). Never load Cloudflare's script yourself; never put the Turnstile
   secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
   `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
