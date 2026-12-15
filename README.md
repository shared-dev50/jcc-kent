# JCC Kent — Website Rebuild

Technical foundation for the Jubilee Covenant Ministries (JCC Kent) website rebuild.

## Stack

- **Framework:** Next.js (App Router)
- **UI:** React + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + self-hosted Inter & Cormorant Garamond variable fonts
- **CMS:** Sanity CMS with embedded Studio at `/studio`
- **Hosting:** Vercel (target platform)

## Project Structure

```text
jcc-kent/
├── public/                     # Static assets (favicon, future local media)
├── src/
│   ├── app/
│   │   ├── (site)/             # Public website routes and shared site layout
│   │   ├── studio/[[...tool]]/ # Embedded Sanity Studio route (/studio)
│   │   ├── error.tsx           # Root error boundary
│   │   ├── globals.css         # Tailwind CSS & typography tokens
│   │   ├── layout.tsx          # Root HTML layout & font loading
│   │   └── not-found.tsx       # 404 fallback page
│   ├── components/
│   │   ├── layout/             # Shared structural layout components
│   │   └── ui/                 # Reusable UI primitives
│   ├── lib/                    # Shared utilities
│   └── sanity/
│       ├── env.ts              # Environment validation (no hardcoded secrets)
│       ├── structure.ts        # Sanity Studio desk structure
│       ├── lib/                # Sanity client, image URL builder, GROQ queries
│       └── schemaTypes/        # CMS document & singleton schemas
├── sanity.config.ts            # Sanity Studio configuration
├── sanity.cli.ts               # Sanity CLI configuration
├── .env.example                # Required environment variable template
└── next.config.ts              # Next.js configuration (cdn.sanity.io enabled)
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (required for Sanity Studio):**

   Copy `.env.example` to `.env.local` and fill in your Sanity project credentials:

   ```bash
   cp .env.example .env.local
   ```

   Required variables:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` — Your Sanity project ID from `https://www.sanity.io/manage`
   - `NEXT_PUBLIC_SANITY_DATASET` — Your Sanity dataset name (typically `production`)

   Optional variables:
   - `NEXT_PUBLIC_SANITY_API_VERSION` — Defaults to `2026-01-01`
   - `SANITY_API_READ_TOKEN` — Server-only viewer token (never prefix with `NEXT_PUBLIC_`)
   - `SANITY_API_WRITE_TOKEN` — CLI-only write token used only for `npm run sanity:seed` (never prefix with `NEXT_PUBLIC_`, not needed on Vercel)

3. **Populate initial verified content (optional, after Sanity project is configured):**

   Preview what will be created without connecting to Sanity:

   ```bash
   npm run sanity:seed:dry-run
   ```

   Once `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `SANITY_API_WRITE_TOKEN` are set in `.env.local`, run:

   ```bash
   npm run sanity:seed
   ```

   Existing published or draft documents are skipped by default so staff edits are never overwritten. Image assets are deduplicated by source URL.

4. **Start the development server:**

   ```bash
   npm run dev
   ```

   - Public website: `http://localhost:3000`
   - Embedded Sanity Studio: `http://localhost:3000/studio`

## Sanity Project Setup Checklist

Before using `/studio`, complete these steps in the [Sanity Management Console](https://www.sanity.io/manage):

1. Create a new Sanity project (or choose an existing JCC Kent project) with a `production` dataset.
2. Copy the **Project ID** into `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Under **API → CORS origins**, add:
   - `http://localhost:3000` (with **Allow credentials** enabled)
   - Your production/preview Vercel domain(s) once deployed (with **Allow credentials** enabled)
4. Under **Members**, invite church staff with least-privilege roles:
   - **Administrator** — Technical lead / senior admin managing project settings, CORS, tokens, and members.
   - **Editor** — Church staff managing Homepage, About Page, Ministries, Events, Sermons & Media, Announcements, and Site Settings.
5. In Vercel project settings, add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and optionally `SANITY_API_READ_TOKEN` (do not add `SANITY_API_WRITE_TOKEN` to Vercel).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server from build output |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript compiler checks (`tsc --noEmit`) |
| `npm run sanity:seed:dry-run` | Preview initial Sanity content migration without connecting |
| `npm run sanity:seed` | Populate Sanity with verified JCC content (skips existing docs) |
