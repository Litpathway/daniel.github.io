# Daniel Bolu — Portfolio

Production-grade personal portfolio with a CMS admin panel. Built with Next.js 16, Tailwind CSS v4, and Supabase.

## Stack

- **Next.js 16** (App Router, TypeScript strict)
- **Tailwind CSS v4** — design tokens in `@theme`
- **Supabase** — Postgres (content), Auth (email/password), Storage (images)
- **@supabase/ssr** — server-side auth in middleware and Server Components

## Local development

```bash
cp .env.local.example .env.local
# Fill in your Supabase URL and anon key
npm install
npm run dev
```

The site works without Supabase configured — it renders the hardcoded seed data from `lib/seed-data.ts`.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. In the SQL Editor, run `supabase/schema.sql`
3. Run `supabase/seed.sql` to seed all content
4. Go to **Storage → New bucket**, create a bucket named `portfolio`, set it to **Public**
5. Back in the SQL Editor run the two storage policies at the bottom of `schema.sql`
6. In **Auth → Settings → Auth**, disable public sign-ups
7. In **Auth → Users**, create your admin account manually
8. Back in the SQL Editor: `insert into admins (email) values ('your@email.com');`
9. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

## Admin panel

Visit `/admin/login` and sign in with your Supabase Auth credentials. The dashboard lets you edit every text field and upload/replace every image. Changes persist immediately in Postgres + Storage and trigger an ISR revalidation of the public site.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in [vercel.com/new](https://vercel.com/new)
3. Add the two env vars under **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy — the build passes cleanly with no Supabase connection required

## Project structure

```
app/
  page.tsx                  # Public site (ISR, revalidate=60)
  admin/
    page.tsx                # Admin wrapper (force-dynamic)
    login/page.tsx          # Login wrapper (force-dynamic)
  api/revalidate/route.ts   # On-demand ISR after admin save
components/
  sections/                 # Nav, Hero, About, Services, Work, Toolkit, Cta, Footer
  admin/                    # Dashboard managers + ImageUpload
  ui/                       # Button, Badge, Toast, RevealOnScroll, CountUp, SkillBar
lib/
  supabase/                 # server.ts, client.ts, types.ts
  queries.ts                # Typed fetchers with seed fallback
  seed-data.ts              # Default content
proxy.ts                    # Next.js 16 auth guard for /admin
supabase/
  schema.sql                # Full schema + RLS + storage policies
  seed.sql                  # Seed data
```
