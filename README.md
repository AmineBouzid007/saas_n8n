# Startilo

**Clarity before every campaign.** Startilo turns product information into structured advertising strategies with AI that helps you think, not think for you. *AI should be an advisor, not an autopilot.*

> Status: early development. The design foundation and the public pages (home, how it works, about) are implemented. See [Project status](#project-status).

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
| Supabase auth pages and protected routes | Not started (Sign In / Get Started links currently 404 until these exist) |
| Dashboard and product submission | Not started |
| n8n integration | Blocked, see below |

### n8n integration: findings and blockers

The existing workflow (`workflow.md`, `test` branch of `ovolant_v1.1.0`) is **not modified** by this project. Findings from inspecting it:

- It starts from an n8n **Form Trigger** ("Product launch pack"), not a webhook. Fields: product name, description, specs, language (`fr`/`ar`/`derja`), product link, target country, sales channel, selling price, advertising budget, photo (jpg/jpeg/png/webp, under about 3 MB).
- Results are written to Supabase tables `runs`, `outputs` (types `understanding`, `marketing_questions`, `marketing_strategy`) and `logs`.
- The caller does not receive a `run_id` from the form submission.
- **No node accepts answers to the marketing questions**, so "answer questions and continue" is not supported by the current workflow.
- Review actions (reviewed, revisions requested) have no workflow state and will live in the app's own tables.

Still needed before building the integration: the production form URL, the Supabase schema and RLS for `runs`/`outputs`/`logs` (including any user-ownership column), and a decision on how to add an answers entry point.

## Deployment

Vercel-ready (standard Next.js). Environment variables are listed in `.env.example`; set them in the Vercel project settings. The app is **not deployed yet**.
