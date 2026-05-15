# DPIM Business Network App

Mobile-first PWA command center untuk Dewan Perdagangan Islam Malaysia.

## Features

- Member command center dengan status ahli, quick actions, scans, matching, RSVP dan tips.
- Business card scanner flow: upload/capture, AI extraction, human review, duplicate warning, sync to directory.
- Approved-member directory dan intro request business matching.
- Event notice + RSVP.
- Contribution pledge untuk zakat, wang, kepakaran, vendor/produk dan masa/tenaga.
- Tips, hadis/zakat dan video content with review states.
- Admin dashboard untuk approve members, matching analytics, content review, pledges dan audit log.
- Supabase migration with RLS, Storage buckets and Edge Functions.
- Local seed fallback when Supabase env vars are not configured.

## Run Locally

```powershell
npm install
npm run dev
```

Open the URL shown by Vite.

## Supabase Setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Apply the migration:

```powershell
supabase db push
```

4. Deploy Edge Functions:

```powershell
supabase functions deploy extract-business-card
supabase functions deploy generate-marketing-tip
supabase secrets set OPENAI_API_KEY=your-server-side-ai-key
```

The frontend never uses the service role key. AI keys belong only in Edge Function secrets.
