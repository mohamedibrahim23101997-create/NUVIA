# NUVIA — Connect & Belong

A premium, bilingual (English/Arabic) 18+ social discovery and dating platform.

## Stack
- React + Vite
- Supabase (Auth, Postgres, Storage, Realtime)
- Vercel deployment

## Local development
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon/publishable key.
4. Run `npm run dev`.

## Product principles
- Adults 18+ only.
- Clear consent, privacy controls, block/report tools and moderation.
- Never expose Supabase service-role keys in browser code.
- Location is optional and should be approximate.
- Arabic RTL and English LTR.

## Current milestone
Frontend foundation and brand shell. Authentication, database policies, matching and messaging are subsequent milestones and must be connected to a configured Supabase project before they are production features.
