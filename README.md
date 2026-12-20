# PILLU — Our Little Universe

A private, romantic, interactive web app created by **Dhanashree** for **Prasanna Tumbde**. It features original grey-blue cat (*Tom*) and brown mouse (*Jerry*) SVG cartoon characters, animations, WebAudio sound effects, five mini-games, a private Supabase photo gallery, a gift studio, Open-When letters, a long-distance hub, romantic extras, a customization dashboard, and a dreamy starry ending.

> **Honest verification note:** Shell execution was denied in the build environment, so `npm install`, `npm run typecheck`, and `npm run build` have **not** been executed here. Please run those locally after downloading the project.

---

## Tech Stack
- **Next.js 14** (App Router) + **TypeScript** (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Tailwind CSS**, **Framer Motion**, **lucide-react**
- **Supabase** (Postgres, Auth, private Storage) with owner-only Row Level Security (RLS)
- **Next.js API route handlers** validated with **zod**
- **WebAudio API** sound effects + user-supplied `/public/music.mp3`
- **Original inline SVG** characters (no copyrighted official artwork, no external image assets required)

---

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Even **before** adding Supabase keys, almost every section works immediately with a clearly labeled **device-storage (`localStorage`) fallback** banner. **Private photo uploads always require Supabase login.**

---

## Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local` and fill in these keys:

| Variable | Required? | Where to find it |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | For cloud sync & photos | Supabase Dashboard → **Project Settings** → **API** → **Project URL** |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For cloud sync & photos | Supabase Dashboard → **Project Settings** → **API** → **Project API keys** → `anon public` |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional (server-only) | Supabase Dashboard → **Project Settings** → **API** → `service_role secret` (NEVER prefix with `NEXT_PUBLIC_`) |
| `PILLU_SECRET_PEPPER` | Optional (server-only) | Generate locally: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

Only `NEXT_PUBLIC_*` variables are exposed to the browser. Security is enforced by Postgres RLS and private Storage policies.

---

## Supabase Setup (Step by Step)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → **New Query**, paste the full contents of [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql), and click **Run**.
   - This creates all **12 tables**: `profiles`, `settings`, `albums`, `photos`, `memories`, `gifts`, `outfits`, `letters`, `quiz_questions`, `game_scores`, `important_dates`, `custom_messages`.
   - Enables **owner-only RLS** (`auth.uid() = user_id` / `id`) on every table.
   - Adds a trigger (`on_auth_user_created`) that creates your profile, settings, and **6 default photo albums** automatically when a user signs up.
   - Creates the private storage bucket **`pillu-photos`** (`public = false`, **5 MB** limit, JPEG/PNG/WebP/GIF only) with per-user folder policies (`<auth.uid()>/<filename>`).
3. Copy your Project URL and Anon Key into `.env.local`.
4. Start the app (`npm run dev`), click **Sign in** in the top banner, and create the private account(s) for yourself and Prasanna.
5. **IMPORTANT — Disable Public Sign-Ups** after your accounts exist:
   - Go to Supabase Dashboard → **Authentication** → **Providers** → **Email** (or **User Signups** under **Authentication** → **Sign In / Providers**).
   - Toggle **OFF** *"Allow new users to sign up"*.
   - Save changes. Nobody else can register on your app!

---

## Deploy to Vercel

1. Push this folder to a **private** GitHub repository (ensure `.env.local` is ignored by `.gitignore`).
2. Import the repo in [vercel.com](https://vercel.com).
3. In Vercel **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `PILLU_SECRET_PEPPER` (optional, server-only)
4. Deploy!
5. In Supabase Dashboard → **Authentication → URL Configuration**, add your Vercel URL (`https://your-app.vercel.app`) to **Site URL** and **Redirect URLs**.

---

## Security Notes
- **Owner-only RLS** on every single database table. Photos uploaded by one account cannot be read, modified, or deleted by another account.
- **Private storage bucket** accessed only through short-lived signed URLs (1 hour) generated server-side after checking `supabase.auth.getUser()`.
- **Magic-byte validation** on uploads (`/api/photos`): file bytes are inspected for real JPEG, PNG, GIF, or WebP headers regardless of file name or declared MIME type. Max size is 5 MB per file.
- **Sanitized text & URLs**: all user inputs strip control characters and HTML tags; URLs allow only `http:`, `https:`, or relative `/` paths.
- **Hashed secret messages**: `/api/secret-message` hashes passwords server-side with Node `crypto.scryptSync` + 16-byte random salt + optional server pepper, compared via `crypto.timingSafeEqual`. Plaintext passwords are never stored. In logged-out device fallback mode, a salted Web Crypto SHA-256 hash is stored instead of plaintext.
- **Security headers** set in `next.config.mjs`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy`.

---

## Personalization Checklist (Where to add your real details)

Everything ships with tasteful sample content so nothing looks empty. Here is every place to swap in your real story:

1. **Background music file**: drop your song at `public/music.mp3` (see `public/music-README.txt`).
2. **Real names & welcome/ending copy**: Dashboard (`Edit` tab) → *Names, Titles & Messages*.
3. **Cities & distance (km)**: `Map` tab → edit Tom's city, Jerry's city, and km counter.
4. **Meeting countdown, anniversary & birthdays**: `Map` tab → *Shared Important Dates*.
5. **Real Couple Quiz questions & answers**: `Games` tab → *Couple Quiz* → click **Edit Q&A**.
6. **Real Love Story memories & timeline**: `Games` tab → *Love Story* (add/order memories).
7. **Real "Open When…" letters (and optional photo URLs)**: `Letters` tab → click pencil icon on any envelope.
8. **Real photos & albums**: sign in → `Photos` tab → upload into the 6 default albums (or create new ones).
9. **Reasons-I-Love-You jar, romantic notes, daily love & activity wheel**: Dashboard (`Edit` tab) → *Love Notes, Jar & Wheel Items*.
10. **Theme, colors, fonts & button style**: Dashboard (`Edit` tab) → pick one of 5 themes or save your own custom color palette.
11. **Password-protected secret message**: `Extras` tab → *Password-Protected Secret Messages*.

---

## Stage-by-Stage Delivery Summary

- **Stage 1 (Foundation)**: Next.js 14 strict config, Tailwind design system, `.env.example`, Supabase SQL migration (`001_initial_schema.sql`), RLS, private storage bucket, sanitize/audio/theme/validation libraries, `PilluContext`, and Intro scene.
- **Stage 2 (Characters & Scenes)**: Original SVG `CatCharacter` and `MouseCharacter`, Love Scene sequence, Angry Jerry 9-emote mini-game, Outfit Studio with live customization & saved/couple outfits.
- **Stage 3 (Mini-Games)**: Couple Quiz (editable), Catch the Hearts (timer + difficulty ramp), Memory Match, Build Our Love Story (reorder + add), Heart Maze (mobile D-pad + keyboard arrows).
- **Stage 4 (Auth, API & Gallery)**: Auth modal & banner, `/api/photos`, `/api/photos/[id]`, `/api/albums`, `/api/sync`, `/api/secret-message`, login-gated private Gallery with multi-upload, 6 default albums, stickers/frames, and 4 views (wall, timeline, scrapbook, slideshow).
- **Stage 5 (Gifts, Letters, Distance)**: Gift Studio (11 types + wrap/ribbon/sticker/bg/animation/save/edit/recreate), 6 animated Open-When Letters (CRUD + photo), Distance Hub (animated SVG map, countdown, anniversary, shared calendar, bucket lists, virtual hug/kiss).
- **Stage 6 (Extras, Dashboard, Ending, Docs)**: All romantic extras (daily love, jar, mystery box, wheel, timeline, wishlist, pocket pet, hashed secret messages, random memory, growing heart, Easter egg, day/night, heart trail, loading preview), full Customization Dashboard, starry Ending hug scene, `README.md`, and `MANUAL_TEST_CHECKLIST.md`.
