'use client';
import {useState} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import './hub.css';

export default function Home(){
 const {lang,setLang}=useLanguage();
 const [open,setOpen]=useState(false);
 return <div className="zs" data-lang={lang} lang={lang} onClick={e=>{if(e.target instanceof Element && e.target.closest('a'))setOpen(false)}} onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
<header className={open?"site-header is-open":"site-header"} id="siteHeader">
  <div className="header-main">
    <a className="brand" href="#top" aria-label="ZAVISTONE home">
      <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="18.4" stroke="#e8be7a" strokeWidth="1.1"/>
        <path d="M12.5 13H27.5L12.5 27H27.5" stroke="#e8be7a" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter"/>
        <path d="M13 31.5H27" stroke="#e8be7a" strokeWidth="1.1"/>
      </svg>
      <span>
        <span className="brand-word">ZAVISTONE</span>
        <span className="brand-sub t-en">Clear signals · Lasting digital assets</span>
        <span className="brand-sub t-ko">명료한 신호 · 오래 남는 자산</span>
      </span>
    </a>

    <nav className="primary-nav" aria-label="Primary">
      <a href="#assets"><span className="t-en">Digital Assets</span><span className="t-ko">디지털 자산</span></a>
      <a href="#distribution"><span className="t-en">Distribution</span><span className="t-ko">유통 &amp; 미디어</span></a>
      <a href="#ventures"><span className="t-en">Ventures &amp; R&amp;D</span><span className="t-ko">벤처 &amp; R&amp;D</span></a>
      <a href="#archive"><span className="t-en">Research Archive</span><span className="t-ko">리서치 아카이브</span></a>
    </nav>

    <div className="header-actions">
      <div className="lang-toggle" role="group" aria-label="Language">
        <button type="button" data-set-lang="en" onClick={()=>setLang("en")} className={lang==="en"?"is-active":""} aria-pressed={lang==="en"}>EN</button>
        <span className="sep">/</span>
        <button type="button" data-set-lang="ko" onClick={()=>setLang("ko")} className={lang==="ko"?"is-active":""} aria-pressed={lang==="ko"}>KR</button>
      </div>
      <a className="btn btn-gold btn-sm header-cta" href="#assets"><span className="t-en">Get LIFE CODE</span><span className="t-ko">LIFE CODE 보기</span></a>
      <button className="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"✕":"☰"}</button>
    </div>
  </div>


  <div className="tier2">
    <div className="tier2-in">
      <span className="tier2-label"><span className="t-en">Archive menu</span><span className="t-ko">아카이브 메뉴</span></span>
      <a href="/intelligence/" target="_blank" rel="noopener">Intelligence</a>
      <span className="dot-sep">·</span>
      <a href="/without-borders/" target="_blank" rel="noopener">Without Borders</a>
      <span className="dot-sep">·</span>
      <a href="/ventures/" target="_blank" rel="noopener">Ventures</a>
      <span className="dot-sep">·</span>
      <a href="/opportunity/" target="_blank" rel="noopener">Opportunity</a>
      <span className="dot-sep">·</span>
      <a href="/about/" target="_blank" rel="noopener">About</a>
      <span className="dot-sep">·</span>
      <a href="/contact/" target="_blank" rel="noopener">Contact</a>
    </div>
  </div>
</header>

<main id="main">


  <section className="hero" id="top">
    <div className="wrap">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="t-en">Zavistone — Insight Studio</span><span className="t-ko">ZAVISTONE — 인사이트 스튜디오</span></p>
          <h1 className="display">
            <span className="t-en">Clear signals.<br/>Lasting <em>digital assets</em>.</span>
            <span className="t-ko">명료한 신호로,<br/>오래 남는 <em>자산</em>을.</span>
          </h1>
          <p className="lede">
            <span className="t-en">Zavistone is an insight studio. We turn noise into clear criteria, and clear criteria into digital assets that keep working — workbooks, research and tools, in Korean and English.</span>
            <span className="t-ko">자비스톤(Zavistone)은 혼란 속에 명료한 기준을 세워, 오래 남는 자산을 만드는 인사이트 스튜디오입니다.</span>
          </p>
          <div className="cta-row">
            <a className="btn btn-gold" href="#assets"><span className="t-en">Explore Digital Assets</span><span className="t-ko">디지털 자산 보기</span><span aria-hidden="true">→</span></a>
            <a className="btn btn-ghost" href="https://jinraystudio.github.io/life-code/" target="_blank" rel="noopener"><span className="t-en">Try Free LIFE CODE</span><span className="t-ko">LIFE CODE 무료 체험</span></a>
          </div>
          <dl className="hero-facts">
            <div><dt><span className="t-en">Flagship</span><span className="t-ko">플래그십</span></dt><dd>LIFE CODE 01</dd></div>
            <div><dt><span className="t-en">Korea</span><span className="t-ko">한국</span></dt><dd>₩9,000–29,000</dd></div>
            <div><dt><span className="t-en">Global</span><span className="t-ko">글로벌</span></dt><dd>$12–14</dd></div>
            <div><dt><span className="t-en">Channels</span><span className="t-ko">채널</span></dt><dd><span className="t-en">06 live</span><span className="t-ko">6개 운영</span></dd></div>
          </dl>
        </div>

        <aside className="hero-panel" aria-label="Flagship asset">
          <div className="panel-top">
            <span><span className="t-en">Flagship — 01</span><span className="t-ko">플래그십 — 01</span></span>
            <span className="muted"><span className="t-en">2027 Edition</span><span className="t-ko">2027 에디션</span></span>
          </div>
          <div className="panel-title-row">
            <div>
              <div className="panel-title">LIFE CODE</div>
              <p className="panel-sub">
                <span className="t-en">Eastern Four Pillars × Psychology — pattern decoding workbooks &amp; readings.</span>
                <span className="t-ko">동양 사주 × 심리학 — 패턴 해독 워크북과 분석서.</span>
              </p>
            </div>
            <svg className="lc-ring" viewBox="0 0 56 56" fill="none" aria-hidden="true">
              <circle cx="28" cy="28" r="26.2" stroke="#e8be7a" strokeWidth="1"/>
              <circle cx="28" cy="28" r="20" stroke="#e8be7a" strokeOpacity=".35" strokeWidth=".8"/>
              <text x="28" y="33" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" letter-spacing="1" fill="#e8be7a">LC</text>
            </svg>
          </div>

          <div className="panel-list">
            <a className="panel-row" href="https://kmong.com/gig/966082" target="_blank" rel="noopener">
              <div>
                <div className="r-name"><span className="t-en">2027 New Year Reading · Korean ed.</span><span className="t-ko">2027 신년운세 사주 PDF · 한국어판</span></div>
                <div className="r-meta"><span>KR · KMONG</span><span className="on"><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span></div>
              </div>
              <span className="r-price">₩9,000~</span>
            </a>
            <div className="panel-row" style={{"cursor": "default"}}>
              <div>
                <div className="r-name"><span className="t-en">80 Operating Systems · Korean ed.</span><span className="t-ko">16가지 성격유형 사주 오행 80가지 사용설명서</span></div>
                <div className="r-meta"><span>KR · KMONG</span><span><span className="t-en">In review</span><span className="t-ko">심사 중</span></span></div>
              </div>
              <span className="r-price" style={{"color": "var(--muted)"}}>₩10,000</span>
            </div>
            <a className="panel-row" href="https://zavistone.gumroad.com/l/life-code-2027" target="_blank" rel="noopener">
              <div>
                <div className="r-name">THE LIFE CODE: 2027</div>
                <div className="r-meta"><span>EN · GUMROAD</span><span className="on"><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span></div>
              </div>
              <span className="r-price">$12</span>
            </a>
            <a className="panel-row" href="https://zavistone.gumroad.com/l/80-operating-systems" target="_blank" rel="noopener">
              <div>
                <div className="r-name">80 OPERATING SYSTEMS</div>
                <div className="r-meta"><span>EN · GUMROAD</span><span className="on"><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span></div>
              </div>
              <span className="r-price">$14</span>
            </a>
          </div>
          <div className="panel-foot">
            <span className="hint"><span className="t-en">Live checkout links</span><span className="t-ko">실제 결제 페이지 연결</span></span>
            <a className="btn-arrow" href="#assets"><span className="t-en">See all assets</span><span className="t-ko">전체 자산 보기</span> ↓</a>
          </div>
        </aside>
      </div>
    </div>
  </section>


  <section className="section" id="assets">
    <div className="wrap">
      <header className="section-head">
        <span className="sec-num" aria-hidden="true">02</span>
        <div className="sec-head-body">
          <p className="eyebrow"><span className="t-en">Direct Checkout</span><span className="t-ko">바로 결제</span></p>
          <h2><span className="t-en">Flagship Digital Assets</span><span className="t-ko">플래그십 디지털 자산</span></h2>
          <p className="sub">
            <span className="t-en">One flagship line, sold where each market already shops. Korean editions on KMONG, English editions on Gumroad — every live button opens the real checkout page.</span>
            <span className="t-ko">하나의 플래그십 상품 라인을 시장에 맞는 곳에서 판매합니다. 한국어판은 KMONG, 영어판은 Gumroad로 각각 실제 결제 페이지와 연결됩니다.</span>
          </p>
        </div>
      </header>

      <div className="asset-grid">


        <article className="card is-featured">
          <div className="card-top">
            <span className="ticket">KR · KMONG</span>
            <span className="badge"><i></i><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span>
          </div>
          <h3>
            <span className="t-en">LIFE CODE 2027 — New Year Reading</span>
            <span className="t-ko">2027 신년운세 사주 PDF<br/>심리로 읽는 맞춤 분석서</span>
          </h3>
          <p className="card-sub">
            <span className="t-en">A psychology-first Four Pillars reading, delivered as a tailored PDF. Korean flagship edition No. 01.</span>
            <span className="t-ko">4주 원국을 심리학으로 번역한 맞춤 분석 PDF. LIFE CODE 국내 1호.</span>
          </p>
          <div className="tiers">
            <div className="tier"><span>Standard</span><strong>₩9,000</strong></div>
            <div className="tier"><span>Deluxe</span><strong>₩19,000</strong></div>
            <div className="tier"><span>Premium</span><strong>₩29,000</strong></div>
          </div>
          <div className="card-foot">
            <a className="btn btn-gold" href="https://kmong.com/gig/966082" target="_blank" rel="noopener"><span className="t-en">Buy on KMONG</span><span className="t-ko">KMONG에서 구매</span> <span aria-hidden="true">→</span></a>
            <span className="url">kmong.com/gig/966082</span>
          </div>
        </article>


        <article className="card is-soon">
          <div className="card-top">
            <span className="ticket" style={{"color": "var(--muted)"}}>KR · KMONG</span>
            <span className="badge soon"><i></i><span className="t-en">In review · Coming soon</span><span className="t-ko">심사 중 · 공개 준비</span></span>
          </div>
          <h3>
            <span className="t-en">LIFE CODE — 80 Operating Systems, Korean ed.</span>
            <span className="t-ko">16가지 성격유형 사주 오행<br/>80가지 사용설명서 PDF</span>
          </h3>
          <p className="card-sub">
            <span className="t-en">16 personality types × Five Elements — an 80-type field manual. Listing is under review and not yet linked.</span>
            <span className="t-ko">16가지 성격유형 × 오행, 80가지 유형을 다룬 사용설명서. 현재 심사 중이며 결제 링크는 승인 후 연결됩니다.</span>
          </p>
          <div className="price"><strong>₩10,000</strong><span><span className="t-en">Korean edition</span><span className="t-ko">한국어판</span></span></div>
          <div className="card-foot">
            <span className="btn btn-soon"><span className="t-en">Coming soon — under review</span><span className="t-ko">심사 진행 중 · 공개 예정</span></span>
          </div>
        </article>


        <article className="card">
          <div className="card-top">
            <span className="ticket">EN · GUMROAD · VOL. 01</span>
            <span className="badge"><i></i><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span>
          </div>
          <h3>THE LIFE CODE: 2027</h3>
          <p className="card-sub">
            <span className="t-en">Decode why you keep repeating the same patterns. A 20-page workbook + 15 AI prompts.</span>
            <span className="t-ko">반복되는 패턴을 해독하는 20쪽 워크북 + AI 프롬프트 15개.</span>
          </p>
          <div className="price"><strong>$12</strong><span><span className="t-en">English · PDF</span><span className="t-ko">영어판 · PDF</span></span></div>
          <div className="card-foot">
            <a className="btn btn-gold" href="https://zavistone.gumroad.com/l/life-code-2027" target="_blank" rel="noopener"><span className="t-en">Buy on Gumroad</span><span className="t-ko">Gumroad에서 구매</span> <span aria-hidden="true">→</span></a>
            <span className="url">zavistone.gumroad.com</span>
          </div>
        </article>


        <article className="card">
          <div className="card-top">
            <span className="ticket">EN · GUMROAD · VOL. 02</span>
            <span className="badge"><i></i><span className="t-en">On sale</span><span className="t-ko">판매 중</span></span>
          </div>
          <h3>80 OPERATING SYSTEMS</h3>
          <p className="card-sub">
            <span className="t-en">16 personality types × Eastern Five Elements. A 25-page workbook + 10 AI prompts.</span>
            <span className="t-ko">16가지 성격유형 × 동양 오행, 25쪽 워크북 + AI 프롬프트 10개.</span>
          </p>
          <div className="price"><strong>$14</strong><span><span className="t-en">English · PDF</span><span className="t-ko">영어판 · PDF</span></span></div>
          <div className="card-foot">
            <a className="btn btn-gold" href="https://zavistone.gumroad.com/l/80-operating-systems" target="_blank" rel="noopener"><span className="t-en">Buy on Gumroad</span><span className="t-ko">Gumroad에서 구매</span> <span aria-hidden="true">→</span></a>
            <span className="url">zavistone.gumroad.com</span>
          </div>
        </article>
      </div>

      <div className="store-line">
        <span><span className="t-en">All English editions live in one store.</span><span className="t-ko">영어판 전체는 하나의 스토어에 있습니다.</span></span>
        <a href="https://zavistone.gumroad.com" target="_blank" rel="noopener">zavistone.gumroad.com ↗</a>
      </div>

      <div className="free-strip">
        <div>
          <p className="eyebrow"><span className="t-en">Free · No sign-up</span><span className="t-ko">무료 체험 · 가입 없음</span></p>
          <h3><span className="t-en">LIFE CODE 2.0 — Free Chart Diagnosis</span><span className="t-ko">LIFE CODE 2.0 — 무료 원국 진단</span></h3>          <p>
            <span className="t-en">Enter your birth date and see your Four Pillars chart, element balance and the one pattern holding you back right now. Nothing is stored.</span>
            <span className="t-ko">생년월일만 입력하면 4주 원국표와 오행 분포, 지금 가장 막힌 핵심 1가지를 무료로 보여 드립니다. 입력값은 어디에도 저장되지 않습니다.</span>
          </p>
        </div>
        <a className="btn btn-ghost" href="https://jinraystudio.github.io/life-code/" target="_blank" rel="noopener"><span className="t-en">Try Free LIFE CODE</span><span className="t-ko">무료로 체험하기</span> <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>


  <section className="section" id="distribution">
    <div className="wrap">
      <header className="section-head">
        <span className="sec-num" aria-hidden="true">03</span>
        <div className="sec-head-body">
          <p className="eyebrow"><span className="t-en">Reach &amp; Channels</span><span className="t-ko">매일 닿는 채널</span></p>
          <h2><span className="t-en">Distribution &amp; Media</span><span className="t-ko">유통 &amp; 미디어</span></h2>
          <p className="sub">
            <span className="t-en">Where the work meets readers every day — a daily sentence brand, a media platform and six live channels.</span>
            <span className="t-ko">매일 독자를 만나는 창구 — 세 문장 브랜드, 미디어 플랫폼, 그리고 6개의 운영 채널.</span>
          </p>
        </div>
      </header>

      <div className="dist-grid">
        <article className="card dist-card">
          <p className="kicker"><span className="t-en">Daily brand</span><span className="t-ko">데일리 브랜드</span></p>
          <h3>Martin 세 문장</h3>
          <p className="card-sub">
            <span className="t-en">Three sentences a day. Short, quiet, kept.</span>
            <span className="t-ko">매일 세 문장. 짧고 조용하게, 꾸준히.</span>
          </p>
          <div className="link-list">
            <a className="link-row" href="https://www.youtube.com/@martin3sentences" target="_blank" rel="noopener"><span className="l-name">YouTube <span className="ext">↗</span></span><span className="l-meta">@martin3sentences</span></a>
            <a className="link-row" href="https://www.threads.net/@martin.zavistone" target="_blank" rel="noopener"><span className="l-name">Threads <span className="ext">↗</span></span><span className="l-meta">@martin.zavistone</span></a>
            <a className="link-row" href="https://www.instagram.com/zavistone/" target="_blank" rel="noopener"><span className="l-name">Instagram <span className="ext">↗</span></span><span className="l-meta">@zavistone</span></a>
          </div>
        </article>

        <article className="card dist-card">
          <p className="kicker"><span className="t-en">Digital media</span><span className="t-ko">디지털 미디어</span></p>
          <h3>SEARFIT</h3>
          <p className="card-sub">
            <span className="t-en">Consumer lifestyle curation and editorial media.</span>
            <span className="t-ko">컨슈머 라이프스타일 큐레이션과 에디토리얼 미디어.</span>
          </p>
          <div className="link-list">
            <a className="link-row" href="https://searfit.com" target="_blank" rel="noopener"><span className="l-name">searfit.com <span className="ext">↗</span></span><span className="l-meta"><span className="t-en">Active venture</span><span className="t-ko">운영 중</span></span></a>
          </div>
          <a className="btn-arrow" href="/ventures/searfit/" target="_blank" rel="noopener"><span className="t-en">Venture page</span><span className="t-ko">벤처 페이지</span> →</a>
        </article>

        <article className="card dist-card">
          <p className="kicker"><span className="t-en">Global channels</span><span className="t-ko">글로벌 채널</span></p>
          <h3><span className="t-en">Global Channels</span><span className="t-ko">글로벌 채널</span></h3>
          <p className="card-sub">
            <span className="t-en">LIFE CODE in English, on the networks readers already use.</span>
            <span className="t-ko">영어권 독자가 이미 쓰는 채널에서 만나는 LIFE CODE.</span>
          </p>
          <div className="link-list">
            <a className="link-row" href="https://x.com/kgun3838" target="_blank" rel="noopener"><span className="l-name">X <span className="ext">↗</span></span><span className="l-meta">@kgun3838 · LIFE CODE</span></a>
            <a className="link-row" href="https://www.instagram.com/zavistone.officiel/" target="_blank" rel="noopener"><span className="l-name">Instagram <span className="ext">↗</span></span><span className="l-meta">@zavistone.officiel</span></a>
            <a className="link-row" href="https://www.pinterest.com/Jinray1386/" target="_blank" rel="noopener"><span className="l-name">Pinterest <span className="ext">↗</span></span><span className="l-meta">Jinray1386</span></a>
          </div>
        </article>
      </div>
    </div>
  </section>


  <section className="section" id="ventures">
    <div className="wrap">
      <header className="section-head">
        <span className="sec-num" aria-hidden="true">04</span>
        <div className="sec-head-body">
          <p className="eyebrow"><span className="t-en">Studio Pipeline</span><span className="t-ko">스튜디오 파이프라인</span></p>
          <h2><span className="t-en">Ventures &amp; R&amp;D</span><span className="t-ko">벤처 &amp; R&amp;D</span></h2>
          <p className="sub">
            <span className="t-en">What is being built next. Only open items carry a link.</span>
            <span className="t-ko">다음으로 만들고 있는 것들. 공개된 항목에만 링크가 있습니다.</span>
          </p>
        </div>
      </header>

      <div className="venture-grid">
        <article className="card venture-card">
          <span className="badge"><i></i><span className="t-en">In development</span><span className="t-ko">개발 중</span></span>
          <h3>VASO</h3>
          <p className="card-sub">
            <span className="t-en">Digital safety &amp; verification infrastructure for cross-border digital environments.</span>
            <span className="t-ko">국경 없는 디지털 환경을 위한 디지털 안전 및 검증 인프라.</span>
          </p>
          <div className="card-foot" style={{"marginTop": "auto", "paddingTop": "22px"}}>
            <a className="btn-arrow" href="/ventures/vaso/" target="_blank" rel="noopener"><span className="t-en">Venture page</span><span className="t-ko">벤처 페이지</span> →</a>
          </div>
        </article>

        <article className="card venture-card hold">
          <span className="badge soon"><i></i><span className="t-en">Coming Soon · Internal R&amp;D</span><span className="t-ko">공개 예정 · 내부 R&amp;D</span></span>
          <div className="vc-name">
            <span className="ko-name">디딤선</span>
            <span className="en-name">DIDIMSEON</span>
          </div>
          <p className="card-sub">
            <span className="t-en">A “safety line” reading for property and loans. Held as internal R&amp;D ahead of trademark and legal review — no service links.</span>
            <span className="t-ko">부동산·대출의 ‘안전선’을 판단하는 연구. 상표·법무 검토 전까지 내부 R&amp;D로만 운영합니다.</span>
          </p>
          <div className="card-foot" style={{"marginTop": "auto", "paddingTop": "22px"}}>
            <span className="hold-note"><span className="t-en">Not yet public</span><span className="t-ko">비공개 단계</span></span>
          </div>
        </article>

        <article className="card venture-card">
          <span className="badge"><i></i><span className="t-en">Advisory</span><span className="t-ko">자문 · B2B</span></span>
          <h3 style={{"letterSpacing": ".01em", "fontSize": "1.65rem"}}>B2B Opportunity Scan</h3>
          <p className="card-sub">
            <span className="t-en">Global opportunity scan, validation sprint and strategic connection for cross-border businesses.</span>
            <span className="t-ko">국경을 넘는 사업을 위한 글로벌 기회 조사, 사업성 검증, 전략적 연결.</span>
          </p>
          <div className="card-foot" style={{"marginTop": "auto", "paddingTop": "22px"}}>
            <a className="btn-arrow" href="/opportunity/scan/" target="_blank" rel="noopener"><span className="t-en">Open Opportunity Scan</span><span className="t-ko">Opportunity Scan 보기</span> →</a>
          </div>
        </article>
      </div>
    </div>
  </section>


  <section className="section" id="archive">
    <div className="wrap">
      <header className="section-head">
        <span className="sec-num" aria-hidden="true">05</span>
        <div className="sec-head-body">
          <p className="eyebrow"><span className="t-en">Nothing Deleted</span><span className="t-ko">삭제 없음 · 그대로 보존</span></p>
          <h2><span className="t-en">Research Archive</span><span className="t-ko">리서치 아카이브</span></h2>
          <p className="sub">
            <span className="t-en">Everything published since 2025 stays online at its original address. The overhaul removes nothing.</span>
            <span className="t-ko">2025년부터 발행한 모든 브리프는 원래 주소에 그대로 남습니다. 이번 개편에서 삭제되는 글은 없습니다.</span>
          </p>
        </div>
      </header>

      <div className="archive-grid">
        <div>
          <p className="list-label"><span className="t-en">Intelligence briefs — 08</span><span className="t-ko">인텔리전스 브리프 — 08</span></p>
          <ul className="brief-list">
            <li><a className="brief-row" href="/intelligence/the-intelligence-sovereignty-vertical-integration-of-compute/" target="_blank" rel="noopener">
              <span className="b-date">2026-02-06</span>
              <span className="b-main"><span className="b-title">THE INTELLIGENCE SOVEREIGNTY: VERTICAL INTEGRATION OF COMPUTE AND</span><span className="b-tag">Global Strategic Macro &amp; Digital Asset Research</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/the-intelligence-standard-strategic-analysis-of-compute-back/" target="_blank" rel="noopener">
              <span className="b-date">2026-02-05</span>
              <span className="b-main"><span className="b-title">THE INTELLIGENCE STANDARD: STRATEGIC ANALYSIS OF COMPUTE-BACKED ECONOMIES AND THE WORLD MODEL REVOLUTION</span><span className="b-tag">Strategic Asset Research &amp; Global Macro Analysis</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/intelligence-standard-2026/" target="_blank" rel="noopener">
              <span className="b-date">2026-02-02</span>
              <span className="b-main"><span className="b-title">The Ascendance of the Intelligence Standard and the Financialization of Compute</span><span className="b-tag">Strategic Alpha / Infrastructure Analysis</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/searfit-platform/" target="_blank" rel="noopener">
              <span className="b-date">2026-02-02</span>
              <span className="b-main"><span className="b-title">Searfit Platform Overview</span><span className="b-tag">Digital Media Brief</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/vaso-infrastructure/" target="_blank" rel="noopener">
              <span className="b-date">2026-02-02</span>
              <span className="b-main"><span className="b-title">VASO Infrastructure Overview</span><span className="b-tag">Technology Brief</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/vaso-digital-safety/" target="_blank" rel="noopener">
              <span className="b-date">2026-01-15</span>
              <span className="b-main"><span className="b-title">The Era of Digital Safety: Why VASO Matters</span><span className="b-tag">Research</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/ai-transition/" target="_blank" rel="noopener">
              <span className="b-date">2025-12-10</span>
              <span className="b-main"><span className="b-title">Decoding Reality: Navigating the AI Transition</span><span className="b-tag">Strategy</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
            <li><a className="brief-row" href="/intelligence/searfit-thesis/" target="_blank" rel="noopener">
              <span className="b-date">2025-11-20</span>
              <span className="b-main"><span className="b-title">Building Traffic Assets: The Searfit Thesis</span><span className="b-tag">Asset Review</span></span>
              <span className="b-arrow" aria-hidden="true">↗</span>
            </a></li>
          </ul>
        </div>

        <aside className="archive-side">
          <p className="list-label"><span className="t-en">Field notes</span><span className="t-ko">필드 노트</span></p>
          <h3><span className="t-en">Building an Independent Research Desk From Anywhere</span><span className="t-ko">어디서나 작동하는 독립 리서치 데스크 구축하기</span></h3>
          <div className="link-list">
            <a className="link-row" href="/without-borders/building-an-independent-research-desk-from-anywhere/" target="_blank" rel="noopener"><span className="l-name">Without Borders <span className="ext">↗</span></span><span className="l-meta"><span className="t-en">Field note</span><span className="t-ko">필드 노트</span></span></a>
          </div>

          <div className="legacy-links">
            <p className="list-label"><span className="t-en">Legacy sections — kept</span><span className="t-ko">기존 섹션 — 그대로 보존</span></p>
            <div className="link-list">
              <a className="link-row" href="/intelligence/" target="_blank" rel="noopener"><span className="l-name">Intelligence <span className="ext">↗</span></span><span className="l-meta">/intelligence/</span></a>
              <a className="link-row" href="/without-borders/" target="_blank" rel="noopener"><span className="l-name">Without Borders <span className="ext">↗</span></span><span className="l-meta">/without-borders/</span></a>
              <a className="link-row" href="/ventures/" target="_blank" rel="noopener"><span className="l-name">Ventures <span className="ext">↗</span></span><span className="l-meta">SEARFIT · JINRAY STUDIO · VASO</span></a>
              <a className="link-row" href="/opportunity/" target="_blank" rel="noopener"><span className="l-name">Opportunity <span className="ext">↗</span></span><span className="l-meta">/opportunity/</span></a>
              <a className="link-row" href="/about/" target="_blank" rel="noopener"><span className="l-name">About <span className="ext">↗</span></span><span className="l-meta">/about/</span></a>
              <a className="link-row" href="/contact/" target="_blank" rel="noopener"><span className="l-name">Contact <span className="ext">↗</span></span><span className="l-meta">/contact/</span></a>
              <a className="link-row" href="/rss.xml" target="_blank" rel="noopener"><span className="l-name">RSS Feed <span className="ext">↗</span></span><span className="l-meta">/rss.xml</span></a>
            </div>
          </div>

          <a className="btn btn-ghost" href="/intelligence/" target="_blank" rel="noopener"><span className="t-en">Open the full archive</span><span className="t-ko">전체 아카이브 열기</span> <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </div>
  </section>

</main>


<footer className="site-footer">
  <div className="wrap">
    <div className="footer-grid">
      <div className="footer-brand">
        <span className="brand-word">ZAVISTONE</span>
        <span className="brand-sub t-en">Clear signals · Lasting digital assets</span>
        <span className="brand-sub t-ko">명료한 신호 · 오래 남는 자산</span>
        <p className="footer-tag"><span className="t-en">Insight studio · Korea &amp; Global</span><span className="t-ko">인사이트 스튜디오 · 한국 &amp; 글로벌</span></p>

        <div className="footer-about">
          <span className="eyebrow">About</span>
          <p className="philosophy">
            <span className="t-en">Clear signals outlast noise.</span>
            <span className="t-ko">명료한 기준은 소음보다 오래 남습니다.</span>
          </p>
          <a href="/about/" target="_blank" rel="noopener"><span className="t-en">About Zavistone</span><span className="t-ko">자비스톤 소개</span> →</a>
        </div>
      </div>

      <div className="footer-col">
        <h4><span className="t-en">Digital Assets</span><span className="t-ko">디지털 자산</span></h4>
        <ul>
          <li><a href="https://kmong.com/gig/966082" target="_blank" rel="noopener">LIFE CODE 2027 · KMONG</a></li>
          <li><a href="https://zavistone.gumroad.com" target="_blank" rel="noopener">LIFE CODE · Gumroad</a></li>
          <li><a href="https://jinraystudio.github.io/life-code/" target="_blank" rel="noopener"><span className="t-en">Free chart diagnosis</span><span className="t-ko">무료 원국 진단</span></a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4><span className="t-en">Channels</span><span className="t-ko">채널</span></h4>
        <ul>
          <li><a href="https://www.youtube.com/@martin3sentences" target="_blank" rel="noopener">YouTube @martin3sentences</a></li>
          <li><a href="https://www.threads.net/@martin.zavistone" target="_blank" rel="noopener">Threads @martin.zavistone</a></li>
          <li><a href="https://www.instagram.com/zavistone/" target="_blank" rel="noopener">Instagram @zavistone</a></li>
          <li><a href="https://x.com/kgun3838" target="_blank" rel="noopener">X @kgun3838</a></li>
          <li><a href="https://www.pinterest.com/Jinray1386/" target="_blank" rel="noopener">Pinterest Jinray1386</a></li>
        </ul>
      </div>

      <div className="footer-col">
        <h4><span className="t-en">Archive &amp; Legal</span><span className="t-ko">아카이브 &amp; 약관</span></h4>
        <ul>
          <li><a href="/intelligence/" target="_blank" rel="noopener"><span className="t-en">Intelligence Archive</span><span className="t-ko">인텔리전스 아카이브</span></a></li>
          <li><a href="/without-borders/" target="_blank" rel="noopener">Without Borders</a></li>
          <li><a href="/ventures/" target="_blank" rel="noopener">Ventures</a></li>
          <li><a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a></li>
          <li><a href="/terms/" target="_blank" rel="noopener">Terms of Service</a></li>
          <li><a href="/cookies/" target="_blank" rel="noopener">Cookie Policy</a></li>
          <li><a href="/disclaimer/" target="_blank" rel="noopener">Disclaimer</a></li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© 2026 ZAVISTONE · Founded by JINRAY</span>
      <span className="dots">
        <span className="t-en">Clear signals. Lasting digital assets.</span>
        <span className="t-ko">명료한 신호. 오래 남는 자산.</span>
      </span>
    </div>
  </div>
</footer>
</div>
}
