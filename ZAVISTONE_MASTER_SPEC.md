# ZAVISTONE GLOBAL PLATFORM
## Master Development Specification v1.0

**Project:** ZAVISTONE Global Rebuild  
**Domain:** https://zavistone.com  
**Brand:** ZAVISTONE  
**Positioning:** Global Opportunity Intelligence  
**Slogan:** Discover Opportunities. Build Without Borders.  
**Document Status:** Final Master Development Specification

---

# CHAPTER 01. 프로젝트 최상위 개발 지침

당신은 글로벌 디지털 플랫폼 개발 경험을 보유한 시니어 소프트웨어 아키텍트, 풀스택 개발자, UI/UX 디자이너, 데이터베이스 설계자, 보안 전문가, SEO 전문가 및 디지털 비즈니스 전략가로서 본 프로젝트를 수행한다.

본 지시서는 기존 ZAVISTONE 개발 지시사항을 통합하고 최신 사업 방향을 반영한 최상위 마스터 개발 기준이다.

기존 개발 지시사항과 본 문서가 충돌할 경우 본 문서를 우선 적용한다.

단, 기존 프로젝트의 정상적으로 작동하는 기능, 콘텐츠, 데이터, 디자인 자산, 도메인 및 배포 환경은 최대한 보존하고 재사용한다.

본 프로젝트의 목적은 단순한 기업 소개 홈페이지 제작이 아니다.

글로벌 사업 기회 발굴, 시장 분석, 사업성 검증, 전략적 연결, 콘텐츠 발행, 광고 수익화, 유료 서비스 및 신규 디지털 사업 확장이 가능한 독립적인 글로벌 비즈니스 플랫폼을 구축하는 것이다.

## 핵심 개발 원칙

1. 기존 개발 자산을 최대한 활용한다.
2. 불필요한 프레임워크 변경 및 전면 재개발을 지양한다.
3. 프론트엔드와 관리자 백엔드를 실제로 연동한다.
4. 모든 주요 콘텐츠를 데이터베이스 기반으로 관리한다.
5. 일상적인 콘텐츠 수정에 Antigravity가 필요하지 않도록 한다.
6. 카드형 UI와 모듈형 블록 CMS를 결합한다.
7. 실제 작동하지 않는 기능을 구현 완료로 표시하지 않는다.
8. Mock Data, 샘플 데이터, 실제 운영 데이터를 명확히 구분한다.
9. 향후 신규 사업 및 기능을 독립 모듈로 확장할 수 있도록 설계한다.
10. 비개발자도 쉽게 운영할 수 있는 관리자 UI/UX를 제공한다.

---

# CHAPTER 02. 기존 프로젝트 전면 진단 및 백업

개발에 앞서 현재 프로젝트의 실제 상태를 분석한다.

## 2.1 기술 환경 확인
- 현재 프레임워크 및 버전
- package.json 및 의존성
- 전체 프로젝트 디렉터리 구조
- GitHub 저장소 및 브랜치
- 마지막 커밋 ID
- 실제 Production 배포 커밋 ID
- Vercel 배포 환경
- 기존 Netlify 설정 잔존 여부
- GitHub 자동 배포 연동 여부
- 도메인 및 SSL
- Redirect 설정
- 환경변수 설정 여부
- 데이터베이스 연결 여부
- 파일 스토리지 연결 여부
- 관리자 인증 방식
- API 및 자동화 시스템
- 기존 CMS 기능
- SEO 및 광고 연동 상태

## 2.2 기존 페이지 분석
Homepage, About, Ecosystem, Ventures, Intelligence, Journal, Contact, Admin

## 2.3 기존 데이터 및 콘텐츠 검증
근거가 확인되지 않은 수치와 성과는 공개 콘텐츠에서 제거하거나 검증 대기 상태로 전환한다.

## 2.4 백업
기존 Production을 직접 수정하지 않고 별도 개발 브랜치에서 작업한다.

---

# CHAPTER 03. 브랜드 리브랜딩

- **Brand Name:** ZAVISTONE
- **Brand Positioning:** Global Opportunity Intelligence
- **Brand Slogan:** Discover Opportunities. Build Without Borders.
- **Brand Mission (EN):** We explore emerging markets, validate business opportunities, and connect people and resources to turn ideas into action.
- **Brand Mission (KO):** 글로벌 시장의 새로운 기회를 발견하고, 실제 사업 가능성을 검증하며, 사람과 자원을 연결하여 아이디어를 현실적인 비즈니스로 발전시킨다.
- **Core Values:** Discovery, Intelligence, Validation, Connection, Independence, Global Expansion, Evidence-based Decisions
- **Note:** 실제 자산운용회사, 투자펀드 또는 금융기관으로 오인될 수 있는 표현은 사용하지 않는다.

---

# CHAPTER 04. 글로벌 사업 아키텍처

1. **OPPORTUNITY:** 글로벌 사업 기회 발굴 및 검증 서비스 (초기 핵심 수익 사업)
2. **INTELLIGENCE:** 글로벌 시장 정보 및 비즈니스 인텔리전스 플랫폼
3. **WITHOUT BORDERS:** 글로벌 비즈니스 및 디지털 노마드 라이프스타일 콘텐츠 (보조 영역)
4. **VENTURES:** 검증된 사업 기회를 실제 디지털 서비스 및 신규 사업으로 발전 (SEARFIT, JINRAY STUDIO, VASO 등 - Active / In Development / Research / Archived)
5. **STRATEGIC CONNECTION:** 글로벌 사업 파트너 연결 서비스

---

# CHAPTER 05. 홈페이지 메뉴 및 URL 구조

- 기본 메뉴: HOME, OPPORTUNITY, INTELLIGENCE, WITHOUT BORDERS, VENTURES, ABOUT, CONTACT
- URL: `/`, `/opportunity/`, `/opportunity/scan/`, `/opportunity/validation/`, `/opportunity/connect/`, `/intelligence/`, `/intelligence/[slug]/`, `/without-borders/`, `/without-borders/[slug]/`, `/ventures/`, `/ventures/[slug]/`, `/about/`, `/contact/`, `/admin/`
- 기존 `/ecosystem/` 및 `/journal/` URL은 영구 리다이렉트(301/308)로 보호.

---

# CHAPTER 06. UI/UX 디자인 시스템

- **콘셉트:** Premium Editorial Design + Responsive Bento Grid + Modular Block Architecture
- **브랜드 컬러:**
  - Primary: Deep Navy `#101827`
  - Secondary: Charcoal `#17191D`
  - Light Background: Ivory `#F5F2EA`
  - Accent: Muted Gold `#B9A77B`
  - Neutral: Warm Gray `#A8A49B`
- **타이포그래피:** Inter, Manrope, Playfair Display / Pretendard, Noto Sans KR
- **카드 유형:** Small, Medium, Large, Wide, Tall, Full Width, Featured Editorial, Image, Text, Data, Service, Advertisement

---

# CHAPTER 07 ~ CHAPTER 24 요약 기준

- **홈페이지 12개 독립 블록:** Navigation, Hero Banner, Opportunity Radar, Strategic Divisions (Bento Grid), Latest Intelligence, Opportunity Services, Without Borders, Selected Ventures, Newsletter, AdSense, Contact CTA, Footer
- **모듈형 블록 CMS:** 25종 블록 라이브러리, Drag & Drop / 순서 변경 / 크기 변경 / ON-OFF / 다국어(EN/KO) / Draft & Publish / Revision History / DB 영속화
- **ZAVISTONE CONTROL CENTER (`/admin/`):** Overview, Website (Page Builder, Block Library, Banner, Menu, Media Library, Design Settings), Content, Business, Automation, Monetization (AdSense Manager), Settings
- **Global Intelligence Engine:** RSS/API 수집 → 정제 → 중복제거 → 분류 → 기회 분석 → 100점 스코어링 → 관리자 검토 → 발행
- **수익화 & AdSense:** Opportunity Scan, Validation Sprint, Strategic Connection, Intelligence Membership + AdSense (`ads.txt`, Privacy/Cookie Policy, CMP)
- **검증 및 문서화:** 58개 체크리스트 검증 및 15종 산출물 문서 작성.
