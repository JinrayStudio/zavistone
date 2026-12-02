# ZAVISTONE GLOBAL PLATFORM — PROJECT AUDIT (PHASE 0)

**감사 일자:** 2026-11-29  
**감사 대상 브랜치:** `master` (Commit: `3f12625`) → 백업 브랜치 `backup-before-master-spec-v1` 생성 완료  
**개발 브랜치:** `feat/zavistone-platform-v1`  
**기준 문서:** `ZAVISTONE_MASTER_SPEC.md` (v1.0)

---

## 1. 현재 프로젝트 기술 환경
| 항목 | 현재 상태 | 비고 |
|---|---|---|
| 프레임워크 | Next.js `16.1.6` (App Router, Turbopack) | 유지 및 활용 |
| 언어 / 런타임 | TypeScript `^5`, React `19.2.3`, Node `@types/node ^20` | 유지 |
| 스타일링 | CSS Modules + Tailwind CSS `^4.1.18` | Master Spec 디자인 시스템으로 통합 |
| 데이터베이스 SDK | `@supabase/supabase-js ^2.112.4` | SDK 설치됨, 로컬 `.env.local` 미연결 |
| 콘텐츠 파싱 | `gray-matter ^4.0.3` (MDX), `rss ^1.2.2` | 유지 및 DB CMS와 병행 |
| 배포 환경 | **Vercel** (`zavistone.com` 도메인 연결) | GitHub `master` 자동 배포 |
| 레거시 배포 설정 | `netlify.toml`, `.netlify/`, `@netlify/plugin-nextjs` 잔존 | 정리 대상 (Vercel 기준 통합) |

## 2. 실제 Production 배포 상태
- `zavistone.com`은 Vercel Edge Network에서 서비스 중이며 GitHub `JinrayStudio/zavistone` (`master`) 푸시 시 자동 배포됨.
- 로컬 `.env.local`에는 `ADMIN_PASSWORD`만 설정되어 있으며, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GITHUB_TOKEN` 등은 미설정 상태임.

## 3. 기존 기능 구현 상태 분류 (Master Spec v1.0 기준)

### VERIFIED (실제 작동 검증)
- **관리자 로그인 보안 (`/api/admin/login`, `src/lib/admin.ts`)**: HMAC SHA-256 서명 세션 쿠키(`httpOnly`, `sameSite: lax`), `crypto.timingSafeEqual` 검증.
- **MDX 파일 기반 게시글 조회 (`src/lib/posts.ts`)**: `content/market-views/*.mdx` 8개 아티클 파싱 및 렌더링.
- **SEO 기본 파일 (`src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/rss.xml/route.ts`)**: 동적 사이트맵/RSS 생성.
- **다국어 Context (`src/context/LanguageContext.tsx`)**: EN/KO 상태 관리 프레임워크.

### PARTIAL (일부 구현)
- **Intelligence Signal Radar (`/intelligence`, `/admin/signals`, `src/lib/signals.ts`)**: 10개 RSS 피드 수집 및 100점 스코어링 로직은 구현되어 있으나, Supabase 미연결 시 인메모리(`memorySignalStore`)에만 저장되어 재시작 시 초기화됨. 또한 `initialSignals` 하드코딩 폴백 데이터 포함.
- **Admin CMS (`/admin`)**: GitHub API 기반 MDX 편집 UI 존재하나 `GITHUB_TOKEN` 미설정 시 작동 불가. 블록 CMS, 미디어 라이브러리, 설정 관리 부재.
- **Supabase 연동 (`src/lib/supabase.ts`, `supabase/schema.sql`)**: 4개 테이블(`content_items`, `content_performance`, `automation_logs`, `signal_items`)만 정의되어 있으며, 전체 플랫폼 테이블 부재.

### MOCK (샘플 또는 시뮬레이션)
- **Contact Form (`src/app/contact/page.tsx`)**: `setTimeout(..., 800)`으로 제출 성공 UI만 표시하며 실제 DB 저장이나 API 전송이 없음.
- **Intelligence Fallback Data**: `src/app/intelligence/page.tsx`의 `initialSignals` 상수 데이터.

### MISSING (미구현 — 신규 구축 대상)
- **신규 브랜드 및 라우트**: `/opportunity`, `/opportunity/scan`, `/opportunity/validation`, `/opportunity/connect`, `/without-borders`, `/without-borders/[slug]`, `/ventures/[slug]`
- **모듈형 블록 CMS & Page Builder**: 25종 블록 스키마, 홈페이지 12개 블록 DB 영속화, 순서/크기/노출/다국어/리비전 관리
- **ZAVISTONE CONTROL CENTER**: 통합 사이드바 관리자 UI (Dashboard, Page Builder, Media Library, Service/Pricing Manager, Inquiries/Leads, Newsletter, AdSense Manager, SEO/Design Settings, Backup/Restore, Audit Logs)
- **수익화 & AdSense 모듈**: AdSense Manager, `ads.txt` 동적 제공, Privacy/Cookie/Disclaimer 법적 페이지 및 동의 배너
- **고객 문의 / 뉴스레터 DB 영속화**: `/api/contact`, `/api/newsletter` 실제 저장 API

## 4. 보안 및 신뢰성 점검 결과
1. **긍정적 요소**: `ADMIN_PASSWORD` 소스코드 하드코딩 없음, HMAC SHA-256 쿠키 인증, `timingSafeEqual` 적용.
2. **보완 필요 항목**:
   - 로그인 Rate Limiting 강화 필요 (서버리스 환경 대응).
   - HTML Sanitization 및 SVG 업로드 정제 로직 필요.
   - 모든 관리자 API(`/api/admin/**`)에 서버 측 `verifyAuth` 일괄 적용 및 Audit Log 기록 필요.
   - 근거 없는 수치/투자펀드 오인 표현 제거 필요.

## 5. 기존 코드 재사용 범위
- `src/lib/admin.ts` (HMAC 인증), `src/lib/signals.ts` (100점 스코어링 및 RSS 파서), `src/lib/posts.ts` (MDX 로더), `src/lib/seo.ts`, `src/context/LanguageContext.tsx`, `content/market-views/*.mdx` 콘텐츠 자산.
