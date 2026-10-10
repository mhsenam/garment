# Garment Team landing page

Next.js 16 + shadcn/ui (RTL, Persian). Page views are counted per day in Upstash Redis and shown at `/viewscounts` (unlisted, noindex).

## Setup

1. On Vercel: project → **Storage** → **Create Database** → **Upstash for Redis** → connect it to this project. Vercel adds the `KV_REST_API_URL` / `KV_REST_API_TOKEN` env vars automatically.
2. Redeploy so the new env vars are picked up.

## Local development

```bash
npm install
vercel env pull .env.local   # pulls the Redis credentials (needs `vercel link` once)
npm run dev
```

Without the Redis env vars the site works, but the view counter and `/viewscounts` will error.

## Content

- Images: `public/images/` (replace files keeping the same names; `logo.png` must have a transparent background).
- Videos, photos list: `src/components/portfolio.tsx`.
- Contact numbers: `src/app/page.tsx` and `src/components/booking-form.tsx`.
