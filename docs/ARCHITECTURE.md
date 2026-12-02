# ZAVISTONE GLOBAL PLATFORM — ARCHITECTURE & DATABASE

## 1. System Architecture
- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, CSS Modules + Bento Grid System
- **Backend / API**: Next.js Route Handlers (`/api/contact`, `/api/newsletter`, `/api/search`, `/api/signals`, `/api/admin/**`)
- **Repository Layer (`src/lib/db.ts`)**: Unified Persistence Layer
  - Production PostgreSQL via **Supabase** (`NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)
  - Safe JSON Persistence Fallback (`data/zavistone-db.json` / `/tmp/zavistone-db.json`) when Supabase env vars are not yet configured, ensuring full functional verification in staging/local environments.
- **Security (`src/lib/admin.ts`, `src/lib/security.ts`)**:
  - HMAC SHA-256 signed `httpOnly` cookie session (`admin_session`)
  - `crypto.timingSafeEqual` verification
  - Login Rate Limiting (5 failed attempts / 15-min lock)
  - Server-side `requireAdmin` enforcement on all `/api/admin/*` routes
  - SVG script/event-handler sanitization & input text sanitization
- **SEO & Monetization**:
  - Dynamic `/sitemap.xml`, `/robots.ts`, `/rss.xml`, `/ads.txt`
  - On-demand `revalidatePath()` when publishing from ZAVISTONE Control Center
  - Conditional Google AdSense `<Script>` & `<AdSlot />` (zero CLS when disabled)

## 2. Database Schema (`supabase/schema_v2.sql`)
12 tables covering full platform operations:
`site_settings`, `page_blocks`, `block_revisions`, `articles`, `opportunities`, `ventures`, `services`, `contact_inquiries`, `newsletter_subscribers`, `media_items`, `intelligence_sources`, `audit_logs` + legacy `signal_items` & `automation_logs`.
