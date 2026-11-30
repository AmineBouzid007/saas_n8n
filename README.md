# Startilo

**Clarity before every campaign.** Startilo turns product information into structured advertising strategies with AI that helps you think, not think for you. *AI should be an advisor, not an autopilot.*

> Status: early development. The design foundation, public pages, authentication and the dashboard shell are implemented. See [Project status](#project-status).

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide · Zod · Supabase (auth, Postgres, storage; not wired yet) · Vercel

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values when features that need them land
npm run dev
```

Scripts: `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`.

Internal design reference: `/design-system` (not linked, `noindex`).

## Design foundation

- Brand palette and semantic tokens (light default, dark via `data-theme="dark"`): `app/globals.css`
- Fonts: Source Serif 4 (headlines) and Inter (interface), both SIL OFL, self-hosted via Fontsource
- Logo assets: `public/brand/` (symbol, primary, monochrome, app icon) and `app/icon.svg` (favicon). The wordmark is outlined from Source Serif 4. The S-symbol is a clean vector recreation of the identity and may be refined.
- Components: `components/ui` (Button, Card, Container), `components/brand/logo.tsx`, `components/motion` (reduced-motion-aware `Reveal`)

## Project status

| Area | State |
| --- | --- |
| Design tokens, fonts, logo assets, base components | Done |
| Homepage (header, hero, philosophy, how it works, features, preview, CTA, footer) | Done |
| How It Works and About pages | Done |
| Supabase auth (sign in, sign up, forgot and reset password) and protected routes | Built, not yet tested against a real Supabase project |
| Dashboard shell (welcome, empty states, settings) | Done. Shows no data yet: no project tables are connected |
| Product submission and results screens | Not started (the "New analysis" page is a labelled placeholder) |
| n8n integration | Blocked, see below |

### n8n integration: findings and blockers

The existing workflow (`workflow.md`, `test` branch of `ovolant_v1.1.0`) is **not modified** by this project. Findings from inspecting it:

- It starts from an n8n **Form Trigger** ("Product launch pack"), not a webhook. Fields: product name, description, specs, language (`fr`/`ar`/`derja`), product link, target country, sales channel, selling price, advertising budget, photo (jpg/jpeg/png/webp, under about 3 MB).
- Results are written to Supabase tables `runs`, `outputs` (types `understanding`, `marketing_questions`, `marketing_strategy`) and `logs`.
- The caller does not receive a `run_id` from the form submission.
- **No node accepts answers to the marketing questions**, so "answer questions and continue" is not supported by the current workflow.
- Review actions (reviewed, revisions requested) have no workflow state and will live in the app's own tables.

Chosen approach for ownership (option A): see `docs/n8n-changes.md` and `supabase/migrations/`. The migration adds `runs.user_id` and read-only policies; it does not touch existing policies.

Still needed before building the integration: the production form URL, the Supabase schema and RLS for `runs`/`outputs`/`logs` (including any user-ownership column), and a decision on how to add an answers entry point.

## Authentication setup (Supabase)

1. Create a Supabase project and copy the project URL and anon key into `.env.local` (see `.env.example`).
2. In Supabase, go to Authentication, then URL Configuration. Set **Site URL** to your site address and add `<site>/auth/callback` to **Redirect URLs**. Add `http://localhost:3000/auth/callback` for local work.
3. Email confirmation is on by default in Supabase. Sign-up then asks the user to confirm by email before signing in.
4. Password-reset links use the PKCE flow, so the link must be opened in the same browser that requested it.

How it works: `proxy.ts` refreshes the session and redirects signed-out visitors away from `/dashboard`. Private pages also re-check the user on the server. Server actions re-validate every input with Zod. Redirect targets are restricted to same-site paths. No service-role key is used anywhere yet.

Setup check: open `/api/health` on your site. It shows which settings are present (true or false only, never the values). Settings are read when a request happens, so changing them on Vercel does not need a rebuild to take effect for sign-in.

Local checks so far used a small local stand-in for Supabase's auth API, not a real project. A real-project test is still needed.

## Deployment

Vercel-ready (standard Next.js). Environment variables are listed in `.env.example`; set them in the Vercel project settings. The app is **not deployed yet**.

## Product submission (new)

`/dashboard/new` posts the product to the n8n form trigger from the server (`lib/n8n/submit.ts`).
Set `N8N_FORM_URL` (server-only) to the Production URL of "On form submission".

Not verified against a real n8n yet: the form input names (`field-0`..`field-9`). Run
`N8N_FORM_URL="<your form url>" node scripts/test-n8n-form.mjs` to print the real names, and fix them in `lib/n8n/submit.ts` if they differ.
Results are not shown in Startilo yet.
