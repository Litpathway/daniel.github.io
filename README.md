# Daniel Bolu — Portfolio

Production-grade personal portfolio with a CMS admin panel. Built with Next.js 16, Tailwind CSS v4, and Supabase. Deploys to **GitHub Pages** via GitHub Actions.

## Stack

- **Next.js 16** (App Router, TypeScript strict, static export)
- **Tailwind CSS v4** — design tokens in `@theme`
- **Supabase** — Postgres (content), Auth (email/password), Storage (images)

## How it works

The site is a **static export** (`output: 'export'`). GitHub Actions builds it on every push to `main` and deploys the `out/` folder to GitHub Pages. During the build, it fetches live content from Supabase using the anon key — if the secrets aren't set it falls back to hardcoded seed data.

The admin panel (`/admin`) is a pure client-side app. All writes go through the Supabase browser client; RLS policies ensure only admins can write.

**After editing content in the admin** → go to GitHub → Actions → "Deploy to GitHub Pages" → "Run workflow" to rebuild with the latest data.

## GitHub Pages setup (one-time)

1. Go to your repo on GitHub → **Settings → Pages**
2. Under **Source**, select **GitHub Actions**
3. Under **Settings → Secrets → Actions**, add two secrets:
   ```
   NEXT_PUBLIC_SUPABASE_URL       = https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY  = your-anon-key
   ```
4. Push to `main` — the Actions workflow builds and deploys automatically
5. Your site is live at `https://yourusername.github.io`

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. In the SQL Editor, run `supabase/schema.sql`
3. Run `supabase/seed.sql` to populate all content
4. Go to **Storage → New bucket**, name it `portfolio`, set to **Public**
5. Run the two storage policies at the bottom of `schema.sql`
6. In **Auth → Settings**, disable public sign-ups
7. In **Auth → Users**, create your admin account manually
8. `insert into admins (email) values ('your@email.com');`

## Local development

```bash
cp .env.local.example .env.local
# Add your Supabase URL and anon key
npm install
npm run dev
```

The site works without Supabase — it renders seed data from `lib/seed-data.ts`.

## Project structure

```
app/
  page.tsx               # Public site (baked at build time)
  admin/page.tsx         # Admin dashboard (client-side only)
  admin/login/page.tsx   # Login page (client-side only)
components/
  sections/              # Nav, Hero, About, Services, Work, Toolkit, Cta, Footer
  admin/                 # Dashboard managers + ImageUpload
  ui/                    # Button, Badge, Toast, RevealOnScroll, CountUp, SkillBar
lib/
  supabase/              # build-client.ts, client.ts, types.ts
  queries.ts             # Build-time fetchers with seed fallback
  seed-data.ts           # Default content
.github/workflows/
  deploy.yml             # Build → GitHub Pages on push to main
supabase/
  schema.sql             # Full schema + RLS + storage policies
  seed.sql               # Seed data
```
