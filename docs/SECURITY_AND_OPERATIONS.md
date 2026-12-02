# ZAVISTONE — BLOCK SYSTEM, ADSENSE, SEO & SECURITY SUMMARY

## 1. Modular Block CMS (`src/lib/types/platform.ts`, `src/components/blocks/BlockRenderer.tsx`)
- 25 block types supported (`hero`, `opportunity_radar`, `strategic_divisions`, `intelligence_feed`, `service_grid`, `without_borders`, `venture_grid`, `newsletter`, `adsense`, `contact_cta`, `banner`, `heading`, `rich_text`, `text_image`, `image_gallery`, `video`, `article_grid`, `featured_article`, `market_data`, `statistics`, `pricing`, `partner`, `spacer`, `divider`, `footer`).
- Responsive 12-column Bento spans: `small`, `medium`, `large`, `wide`, `tall`, `full`.
- Bilingual (`en` / `ko`) fields, visibility toggle, status (`draft` / `published` / `scheduled`), and revision snapshots (`block_revisions`).

## 2. Google AdSense Setup
- Managed via **Admin → Monetization → AdSense Manager**.
- `/ads.txt` route dynamically serves `google.com, pub-..., DIRECT, f08c47fec0942fa0` when enabled.
- Legal compliance pages: `/privacy/`, `/terms/`, `/cookies/`, `/disclaimer/`.

## 3. Security & Environment Variables
Required in Vercel / `.env.local`:
- `ADMIN_PASSWORD` (Required for Control Center access)
- `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` (Recommended for persistent PostgreSQL in production)
- `NEXT_PUBLIC_GA_ID` & `NEXT_PUBLIC_GSC_VERIFICATION` (Optional analytics/Search Console)

**Note**: No secrets or passwords are ever hardcoded in source code or committed to Git.
