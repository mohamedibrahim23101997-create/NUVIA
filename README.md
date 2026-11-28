# NUVIA — Connect & Belong

A premium, bilingual (English/Arabic) 18+ social discovery and dating platform.

## Stack
- React + Vite
- Supabase Auth + Postgres (RLS enabled)
- Vercel deployment

## Local development
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set:
   - `VITE_SUPABASE_URL` — your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase publishable/anon key
4. In Supabase Dashboard -> SQL Editor, run `supabase/migrations/001_initial_schema.sql`.
5. In Supabase Authentication -> URL Configuration, set your deployed site URL and add local development URL `http://localhost:5173` to Redirect URLs.
6. Run `npm run dev`.

## Vercel environment variables
Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Project Settings -> Environment Variables, for Preview and Production, then redeploy.

## Current functionality
- Bilingual English/Arabic landing page with RTL layout.
- Supabase email/password sign-up and sign-in.
- 18+ age validation in the UI and database trigger/constraint.
- Profile creation and private per-user profile access protected by Row Level Security.
- Session persistence and sign-out.

## Security and product principles
- Adults 18+ only.
- Never expose Supabase service-role or secret keys in browser code.
- Location is not collected during registration.
- Profiles are private to their owner in this first milestone. Discovery, matching, messaging, block/report and moderation need separate carefully designed policies before launch.
