# ZAVISTONE CONTROL CENTER — 관리자 운영 가이드 (비개발자용)

본 가이드는 코딩이나 개발 도구 없이 `https://zavistone.com/admin/` 에서 직접 사이트를 운영하는 방법을 설명합니다.

---

## 1. 관리자 로그인 방법
1. 웹 브라우저에서 `https://zavistone.com/admin/` 으로 접속합니다.
2. 설정된 관리자 비밀번호를 입력하고 **Control Center 접속** 버튼을 클릭합니다.
   - 보안을 위해 5회 이상 잘못된 비밀번호를 입력하면 15분간 접속이 제한됩니다.

## 2. 홈페이지 문구·배너·카드 순서 변경 (Page Builder)
1. 좌측 메뉴에서 **WEBSITE → 페이지 빌더 (Page Builder)** 를 클릭합니다.
2. **순서 변경:** 좌측 블록 목록에서 `↑` / `↓` 버튼으로 섹션 순서를 바꿉니다.
3. **숨기기/보이기:** 우측 편집 패널에서 **공개 페이지에 노출 (Visible ON/OFF)** 체크를 켜거나 끕니다.
4. **문구 및 버튼 수정:** 우측 패널에서 제목(English/한국어), 소제목, 설명, 버튼 문구, 연결 URL을 수정합니다.
5. **블록 추가/복제/삭제:** 좌측 하단 **+ 블록 라이브러리 추가**에서 새 블록을 추가하거나, 각 블록의 `⧉`(복제) / `✕`(삭제) 버튼을 사용합니다.
6. **즉시 반영:** 우측 상단 **저장 및 즉시 발행** 버튼을 누르면 코드 수정이나 재배포 없이 홈페이지에 즉시 반영됩니다.
7. **이전 버전 복원:** 좌측 하단 **이전 버전 (Revision History)** 에서 과거 시점을 클릭하면 해당 구성으로 복원됩니다.

## 3. 게시글 발행 및 한국어/영어 콘텐츠 관리
1. 좌측 메뉴 **CONTENT → 게시글 관리 (Articles)** 로 이동합니다.
2. **+ 새 게시글 작성** 버튼을 누르거나 기존 글의 **수정** 버튼을 클릭합니다.
3. 섹션(`Intelligence` 또는 `Without Borders`), URL Slug, 카테고리, 발행 상태(`Published`, `Draft`, `Scheduled`, `Private`)를 선택합니다.
4. 영어와 한국어 제목·요약·본문을 각각 입력하고 출처(Original Source)를 기록한 뒤 **저장하기**를 누릅니다.

## 4. 이미지 및 PDF 업로드 (Media Library)
1. **CONTENT → 미디어 라이브러리 (Media)** 로 이동합니다.
2. 이미지 대체 텍스트(Alt Text)를 입력하고 파일 선택(JPG, PNG, WebP, SVG, PDF 지원)을 누르면 즉시 업로드됩니다.

## 5. 서비스 가격 및 활성화 관리
1. **BUSINESS → 서비스 & 가격 (Services)** 로 이동합니다.
2. 각 서비스(Opportunity Scan, Validation Sprint, Strategic Connection, Intelligence Membership)의 활성화 체크박스로 공개 여부를 제어하고, 가격 및 소요 기간을 수정합니다.

## 6. 고객 문의 및 뉴스레터 구독자 확인
1. **BUSINESS → 고객 문의 & 구독자** 메뉴에서 접수된 모든 문의를 확인합니다.
2. 상태(`New` → `Reviewing` → `Contacted` → `Proposal Sent` → `Completed` → `Closed`)를 변경하고 관리자 메모를 남깁니다.

## 7. Google AdSense 광고 설정
1. **MONETIZATION → AdSense 관리자** 로 이동합니다.
2. **Google AdSense 전체 활성화**를 체크하고 Publisher ID(`ca-pub-...`)와 페이지별 Slot ID를 입력합니다.
3. 활성화 시 `/ads.txt` 가 자동으로 제공되며, 비활성화 시 공개 페이지에 광고 빈 공간이 남지 않습니다.

## 8. Global Signal Radar (정보 수집 자동화)
1. **AUTOMATION → Global Signal Radar** 에서 **수동 스캔 즉시 실행**을 클릭하면 등록된 RSS/공식 소스에서 시그널을 수집해 100점 기준으로 평가합니다.
2. 하단 **데이터 소스 관리**에서 새 RSS URL을 추가하거나 활성/중지할 수 있습니다.

## 9. 백업 및 복원
1. **SETTINGS → 디자인 · SEO · 백업** 메뉴에서 **전체 DB JSON 백업 다운로드**를 클릭해 정기 백업을 보관하세요.
2. 필요 시 **백업 JSON 복원 업로드**로 전체 데이터를 복구할 수 있습니다.
