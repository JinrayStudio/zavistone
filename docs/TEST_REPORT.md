# ZAVISTONE GLOBAL PLATFORM — TEST REPORT

**검증 일자:** 2026-12-03  
**검증 브랜치:** `feat/zavistone-platform-v1`  
**검증 환경:** Next.js 16.1.6 Production Build (`npx next build --webpack` + `npx next start -p 3099`)

---

## 1. 빌드 및 정적 분석
| 검사 항목 | 결과 | 비고 |
|---|---|---|
| `npm run lint` (ESLint) | **PASS** | Exit Code 0, 경고/오류 0건 |
| `npx tsc --noEmit` (TypeScript) | **PASS** | 타입 오류 0건 |
| `npx next build --webpack` | **PASS** | 50/50 라우트 빌드 완료 |

## 2. 공개 라우트 및 SEO 검증 (실제 HTTP 응답)
| 경로 | 결과 | 상태 코드 |
|---|---|---|
| `/` (홈페이지 12블록 CMS) | **PASS** | 200 |
| `/opportunity/` | **PASS** | 200 |
| `/opportunity/scan/` | **PASS** | 200 |
| `/intelligence/` | **PASS** | 200 |
| `/without-borders/` | **PASS** | 200 |
| `/ventures/` | **PASS** | 200 |
| `/about/` | **PASS** | 200 |
| `/contact/` | **PASS** | 200 |
| `/privacy/`, `/terms/` | **PASS** | 200 |
| `/ads.txt` | **PASS** | 200 |
| `/sitemap.xml`, `/robots.txt` | **PASS** | 200 |

## 3. 보안 및 API 기능 검증
| 테스트 항목 | 결과 | 확인 내용 |
|---|---|---|
| 비인가 `/api/admin/platform/` 접근 | **PASS** | HTTP 401 차단 |
| 잘못된 비밀번호 `/api/admin/login/` | **PASS** | HTTP 401 차단 |
| 올바른 비밀번호 `/api/admin/login/` | **PASS** | HTTP 200 + `admin_session` 쿠키 발급 |
| 인증 후 `/api/admin/platform/` 조회 | **PASS** | HTTP 200 (78,235 bytes JSON) |
| `/api/contact/` 고객 문의 접수 | **PASS** | HTTP 200 DB 저장 |
| `/api/newsletter/` 뉴스레터 구독 | **PASS** | HTTP 200 DB 저장 |
| `/api/search/?q=SEARFIT` 글로벌 검색 | **PASS** | HTTP 200 (1,064 bytes) |

## 4. 미검증 / 운영 환경 설정 필요 항목 (UNVERIFIED)
- **Supabase PostgreSQL 실운영 연동**: 현재 로컬 `.env.local`에 `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`가 미설정되어 Local JSON 영속 스토어 모드로 검증됨. Vercel 운영 환경에 Supabase 키 등록 후 `supabase/schema_v2.sql` 실행 필요.
- **Google AdSense 심사 및 실광고 노출**: AdSense Manager 코드는 구현 및 비활성 안전성 검증 완료. 실제 Publisher ID / Slot ID 등록 후 Google 심사 필요.
- **Staging / Production 도메인 배포**: 현재 `feat/zavistone-platform-v1` 브랜치에 구현 완료 상태이며, `master` 병합 및 `zavistone.com` 반영 전 최종 확인 대기.
