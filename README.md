# CodeDiscern

AI Code Discernment Engine — paste AI-generated code, get a ruthless security/optimization/reliability audit with a refactored version and gamified scorecard.

## Stack
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Next.js API Routes (`/api/analyze`) calling Google Gemini (free tier)
- **Database/Auth**: Supabase (Postgres + Auth)
- **Hosting**: Vercel

## Local Setup

```bash
npm install
cp .env.local.example .env.local
# fill in your keys in .env.local
npm run dev
```

Open http://localhost:3000

## Environment Variables

| Variable | Where to get it |
|---|---|
| `GEMINI_API_KEY` | aistudio.google.com/app/apikey (free) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase project → Settings → API |

## Database Setup

Run `supabase/migrations/001_init.sql` in your Supabase SQL Editor.
This creates `profiles` + `audits` tables with RLS policies and an auto-profile-creation trigger.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in Vercel
3. Add the environment variables above in Vercel → Settings → Environment Variables
4. Deploy
