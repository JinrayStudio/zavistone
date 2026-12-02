# ZAVISTONE GLOBAL PLATFORM — DEVELOPMENT PLAN

**기준 문서:** `ZAVISTONE_MASTER_SPEC.md` (v1.0)  
**개발 브랜치:** `feat/zavistone-platform-v1`

---

## 단계별 개발 로드맵

### PHASE 1. Brand & Frontend Rebuild
1. **디자인 시스템 (`src/styles/design-system.css`, `src/app/globals.css`)**
   - Deep Navy `#101827`, Charcoal `#17191D`, Ivory `#F5F2EA`, Muted Gold `#B9A77B`, Warm Gray `#A8A49B`
   - Inter + Playfair Display + Pretendard/Noto Sans KR 타이포그래피
   - Responsive 12-Column Bento Grid 및 카드 변형(Small, Medium, Large, Wide, Tall, Full Width, Featured Editorial, Service, AdSense)
2. **글로벌 내비게이션 & 푸터 & 다국어/검색**
   - 메뉴: HOME, OPPORTUNITY, INTELLIGENCE, WITHOUT BORDERS, VENTURES, ABOUT, CONTACT
   - Global Search 모달, EN/KO Language Switcher, Newsletter 연동
   - 법적 페이지: `/privacy`, `/terms`, `/cookies`, `/disclaimer`
3. **신규 라우트 및 기존 URL 보호**
   - `/opportunity`, `/opportunity/scan`, `/opportunity/validation`, `/opportunity/connect`
   - `/intelligence`, `/intelligence/[slug]`
   - `/without-borders`, `/without-borders/[slug]`
   - `/ventures`, `/ventures/[slug]`
   - `/about`, `/contact`
   - 리다이렉트 (`next.config.ts`): `/ecosystem/` → `/ventures/`, `/journal/` → `/intelligence/`

### PHASE 2. Core Backend, Database & Modular Block CMS
1. **Database Schema (`supabase/schema_v2.sql`) & Unified Data Layer (`src/lib/db.ts`)**
   - Supabase PostgreSQL 우선 연동 + 미설정 환경에서도 완전 작동하는 JSON 영속 스토어 폴백 (`data/zavistone-db.json` / `/tmp`)
   - 연결 상태 투명 표시 (`isSupabaseConfigured()`)
2. **모듈형 블록 CMS (`src/lib/types/blocks.ts`, `src/components/blocks/BlockRenderer.tsx`)**
   - 홈페이지 12개 기본 블록 + 25종 블록 타입 지원
   - DB 기반 블록 CRUD, 순서/크기/노출/다국어/스타일/CTA/Draft & Publish/Revision History
3. **ZAVISTONE CONTROL CENTER (`/admin`)**
   - Overview (Dashboard, Activity/Audit Log)
   - Website (Page Builder, Menu Manager, Design Settings)
   - Content (Article Manager, Ventures Manager, Media Library)
   - Business (Service & Pricing Manager, Customer Inquiries & Leads, Newsletter Subscribers)
   - Automation (Global Signal Radar, Source Manager, Logs)
   - Monetization (AdSense Manager, `ads.txt` 연동)
   - Settings (General & SEO, Backup & Restore JSON)

### PHASE 3. Business, Monetization & SEO
1. **Opportunity Services & Lead Pipeline**: `/api/contact`, `/api/newsletter`, `/api/services` 실제 DB 저장 및 Admin 상태 관리
2. **Google AdSense 통합**: `AdSlot` 컴포넌트(비활성 시 빈 공간 제거, 레이아웃 시프트 방지), `/ads.txt` 동적 라우트
3. **SEO & Accessibility**: 동적 `sitemap.ts`, `robots.ts`, JSON-LD, Semantic HTML, WCAG 2.2 AA 대비/포커스 준수

### PHASE 4. Global Intelligence Engine
1. **Source Manager + RSS Collector + Deduplication + 100-Point Explainable Scoring + Approval Queue**
2. **실행 로그 (`automation_logs`) DB 저장 및 Admin 모니터링**

### PHASE 5. Verification & Documentation
1. `npm run build`, `npm run lint`, API/페이지 통합 테스트 실행
2. 15종 산출물 문서 완비 및 `TEST_REPORT.md` 기록
