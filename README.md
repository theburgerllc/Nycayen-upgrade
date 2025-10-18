# NYCAYEN — Metropolitan Edge (Neumorphic) Starter

Brand-new build scaffold for nycayen.com with a cohesive neumorphic design system and clean `/services/*` structure.

## Stack
- Next.js (App Router, TS)
- TailwindCSS
- Framer Motion
- lucide-react

## Run
```bash
npm i
npm run dev
```


## Add‑ons

### Booking (Calendly)
- Set `NEXT_PUBLIC_CALENDLY_URL` in `.env.local` to your scheduling link.

### CMS (Contentlayer)
- Edit content in `content/services/*.mdx` and `content/gallery/*.mdx`.
- Types are generated automatically.

### SEO
- Built-in `app/robots.ts` and `app/sitemap.ts`.
- JSON‑LD helpers in `lib/seo.ts` and `<JsonLd />` component.

### CI / Vercel
- GitHub Actions `ci.yml` builds, runs a11y checks, and deploys if Vercel secrets exist:
  - `VERCEL_TOKEN`, `VERCEL_ORG_ID` (and set your default project in the repo or pass `--prod`).
