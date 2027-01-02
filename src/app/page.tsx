'use client';
import {useState} from 'react';
import {useLanguage} from '@/context/LanguageContext';
import './hub.css';

const ZMark = ({className = 'brand-mark'}: {className?: string}) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <circle cx="20" cy="20" r="18.2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M11 12H28L12 27H29" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="miter"/>
    <path d="M13 31.5H27" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export default function Home(){
  const {lang,setLang}=useLanguage();
  const [open,setOpen]=useState(false);

  return (
  <div className="zs" data-lang={lang} lang={lang}
    onClick={e=>{if(e.target instanceof Element && e.target.closest('a')) setOpen(false)}}
    onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>

  <header className={open ? 'site-header is-open' : 'site-header'} id="siteHeader">
    <div className="header-in">
      <a className="brand" href="#top" aria-label="ZAVISTONE — Home">
        <ZMark />
        <span className="brand-word">ZAVISTONE</span>
      </a>

      <nav className="primary-nav" aria-label="Primary">
        <a href="#assets"><span className="t-en">Assets</span><span className="t-ko">운영 자산</span></a>
        <a href="#channels"><span className="t-en">Channels</span><span className="t-ko">채널</span></a>
        <a href="#about"><span className="t-en">About</span><span className="t-ko">소개</span></a>
      </nav>

      <div className="header-actions">
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-set-lang="en" onClick={()=>setLang('en')} className={lang==='en' ? 'is-active' : ''} aria-pressed={lang==='en'}>EN</button>
          <span className="sep" aria-hidden="true">|</span>
          <button type="button" data-set-lang="ko" onClick={()=>setLang('ko')} className={lang==='ko' ? 'is-active' : ''} aria-pressed={lang==='ko'}>KR</button>
        </div>
        <button className="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
      </div>
    </div>
  </header>

  <main id="main">

    {/* ───────────── Hero ───────────── */}
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow"><span className="t-en">DIGITAL ASSET STUDIO</span><span className="t-ko">디지털 자산 스튜디오</span></p>
        <h1 className="display">
          <span className="t-en">Clear signals.<br/><em>Lasting digital assets.</em></span>
          <span className="t-ko">복잡함을 덜어내고,<br/><em>오래 남는 자산을 만듭니다.</em></span>
        </h1>
        <p className="lede">
          <span className="t-en">We design and operate focused digital products and media brands built to endure.</span>
          <span className="t-ko">데이터와 심리를 바탕으로, 일상에서 바로 쓰이는 디지털 상품과 미디어 브랜드를 기획하고 운영합니다.</span>
        </p>
        <div className="hero-actions">
          <a className="btn btn-gold" href="#assets"><span className="t-en">View assets</span><span className="t-ko">운영 자산 보기</span><span aria-hidden="true">→</span></a>
          <a className="btn btn-line" href="#about"><span className="t-en">About the studio</span><span className="t-ko">스튜디오 소개</span></a>
        </div>

        <nav className="hero-index" aria-label="Index">
          <a className="index-row" href="#assets">
            <span className="idx-num">01</span>
            <span className="idx-body">
              <span className="idx-cat"><span className="t-en">Assets</span><span className="t-ko">운영 자산</span></span>
              <span className="idx-val">LIFE CODE</span>
            </span>
            <span className="idx-arrow" aria-hidden="true">↓</span>
          </a>
          <a className="index-row" href="#channels">
            <span className="idx-num">02</span>
            <span className="idx-body">
              <span className="idx-cat"><span className="t-en">Channels</span><span className="t-ko">채널</span></span>
              <span className="idx-val">Martin 세 문장 · SEARFIT</span>
            </span>
            <span className="idx-arrow" aria-hidden="true">↓</span>
          </a>
          <a className="index-row" href="#about">
            <span className="idx-num">03</span>
            <span className="idx-body">
              <span className="idx-cat"><span className="t-en">About</span><span className="t-ko">소개</span></span>
              <span className="idx-val"><span className="t-en">Clear criteria, built to last</span><span className="t-ko">명료한 기준, 오래 남는 것</span></span>
            </span>
            <span className="idx-arrow" aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>
    </section>

    {/* ───────────── 01 Assets ───────────── */}
    <section className="section" id="assets">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow"><span className="t-en">01 — Assets</span><span className="t-ko">01 — 운영 자산</span></p>
          <div className="section-head-row">
            <h2><span className="t-en">Active Portfolio</span><span className="t-ko">운영 포트폴리오</span></h2>
            <p className="section-sub">
              <span className="t-en">A small portfolio held to one standard — each asset must be useful on its own, and built to last.</span>
              <span className="t-ko">하나의 기준으로만 운영합니다. 각 자산은 그 자체로 쓸모 있어야 하고, 오래 견뎌야 합니다.</span>
            </p>
          </div>
        </header>

        <article className="asset-card">
          <div className="asset-aside">
            <span className="badge"><i aria-hidden="true"></i><span className="t-en">Flagship</span><span className="t-ko">플래그십</span></span>
            <span className="lc-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="#e8be7a" strokeWidth="1"/>
                <circle cx="32" cy="32" r="24" stroke="#e8be7a" strokeOpacity=".28" strokeWidth=".8"/>
                <text x="32" y="37.5" textAnchor="middle" fontFamily="Georgia, 'Playfair Display', serif" fontSize="16" letterSpacing="1" fill="#e8be7a">LC</text>
              </svg>
            </span>
            <h3 className="asset-name">LIFE CODE</h3>
            <p className="asset-desc">
              <span className="t-en">A flagship brand that reads recurring patterns of the mind through Four Pillars and psychology.</span>
              <span className="t-ko">사주와 심리로 반복되는 마음 패턴을 읽는 플래그십 브랜드</span>
            </p>
          </div>

          <div className="asset-links">
            <ul className="asset-list t-en">
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/life-code-2027" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">THE LIFE CODE: 2027</span>
                    <span className="al-meta">English edition · PDF · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$12</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/80-operating-systems" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">80 OPERATING SYSTEMS</span>
                    <span className="al-meta">English edition · PDF · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$14</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/relationship-pattern-workbook" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">Why Do I Keep Choosing the Same Person?</span>
                    <span className="al-meta">Relationship Pattern Workbook · PDF · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$14.90</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://kmong.com/gig/992089" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">80 Five-Element Operating Manuals</span>
                    <span className="al-meta">Korean edition · PDF · Kmong #992089</span>
                  </span>
                  <span className="al-right"><span className="al-price">₩10,000</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
            </ul>

            <ul className="asset-list t-ko">
              <li>
                <a className="asset-link" href="https://kmong.com/gig/966082" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">2027 신년운세 사주 PDF · 심리로 읽는 맞춤 분석서</span>
                    <span className="al-meta">크몽 #966082</span>
                  </span>
                  <span className="al-right"><span className="al-price">₩9,000~</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://kmong.com/gig/992089" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">16가지 성격유형 사주 오행 80가지 사용설명서 PDF</span>
                    <span className="al-meta">크몽 #992089</span>
                  </span>
                  <span className="al-right"><span className="al-price">₩10,000</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://jinraystudio.github.io/life-code/" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">무료 원국 체험</span>
                    <span className="al-meta">LIFE CODE 2.0 · 가입 없음</span>
                  </span>
                  <span className="al-right"><span className="al-price">무료</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/life-code-2027" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">THE LIFE CODE: 2027</span>
                    <span className="al-meta">영문판 · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$12</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/80-operating-systems" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">80 OPERATING SYSTEMS</span>
                    <span className="al-meta">영문판 · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$14</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
              <li>
                <a className="asset-link" href="https://zavistone.gumroad.com/l/relationship-pattern-workbook" target="_blank" rel="noopener">
                  <span className="al-main">
                    <span className="al-title">Why Do I Keep Choosing the Same Person?</span>
                    <span className="al-meta">Relationship Pattern Workbook · 영문판 · Gumroad</span>
                  </span>
                  <span className="al-right"><span className="al-price">$14.90</span><span className="al-arrow" aria-hidden="true">↗</span></span>
                </a>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    {/* ───────────── 02 Channels ───────────── */}
    <section className="section" id="channels">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow"><span className="t-en">02 — Channels</span><span className="t-ko">02 — 채널</span></p>
          <div className="section-head-row">
            <h2><span className="t-en">Media &amp; Distribution</span><span className="t-ko">미디어와 채널</span></h2>
            <p className="section-sub">
              <span className="t-en">Where the work meets readers every day — a daily essay brand, a curation blog, and the channels that carry it further.</span>
              <span className="t-ko">매일 독자를 만나는 자리 — 세 문장 에세이 브랜드, 큐레이션 블로그, 그리고 더 멀리 닿는 채널.</span>
            </p>
          </div>
        </header>

        <div className="channel-grid">
          <article className="channel-card">
            <div className="ch-head">
              <span className="ch-num">01</span>
              <span className="ch-kind"><span className="t-en">Daily brand</span><span className="t-ko">데일리 브랜드</span></span>
            </div>
            <h3>Martin 세 문장</h3>
            <p className="ch-desc">
              <span className="t-en">Three-sentence essays that settle the day, with practical notes on using AI.</span>
              <span className="t-ko">하루를 정돈하는 세 문장 에세이와 실전 AI 활용기</span>
            </p>
            <ul className="ch-links">
              <li><a href="https://www.youtube.com/@martin3sentences" target="_blank" rel="noopener"><span className="cl-name">YouTube</span><span className="cl-handle">@martin3sentences</span></a></li>
              <li><a href="https://www.threads.net/@martin.zavistone" target="_blank" rel="noopener"><span className="cl-name">Threads</span><span className="cl-handle">@martin.zavistone</span></a></li>
              <li><a href="https://www.instagram.com/zavistone/" target="_blank" rel="noopener"><span className="cl-name">Instagram</span><span className="cl-handle">@zavistone</span></a></li>
            </ul>
          </article>

          <article className="channel-card">
            <div className="ch-head">
              <span className="ch-num">02</span>
              <span className="ch-kind"><span className="t-en">Digital media</span><span className="t-ko">디지털 미디어</span></span>
            </div>
            <h3>SEARFIT</h3>
            <p className="ch-desc">
              <span className="t-en">A media blog curating everyday life and trend information.</span>
              <span className="t-ko">생활과 트렌드 정보를 큐레이션하는 미디어 블로그</span>
            </p>
            <ul className="ch-links">
              <li><a href="https://searfit.com" target="_blank" rel="noopener"><span className="cl-name">searfit.com</span><span className="cl-handle">Website</span></a></li>
            </ul>
          </article>

          <article className="channel-card">
            <div className="ch-head">
              <span className="ch-num">03</span>
              <span className="ch-kind"><span className="t-en">Global</span><span className="t-ko">글로벌</span></span>
            </div>
            <h3>Global</h3>
            <p className="ch-desc">
              <span className="t-en">Where the English editions are distributed across global networks.</span>
              <span className="t-ko">영문판 자산을 유통하는 글로벌 채널</span>
            </p>
            <ul className="ch-links">
              <li><a href="https://x.com/kgun3838" target="_blank" rel="noopener"><span className="cl-name">X</span><span className="cl-handle">@kgun3838</span></a></li>
              <li><a href="https://www.pinterest.com/Jinray1386/" target="_blank" rel="noopener"><span className="cl-name">Pinterest</span><span className="cl-handle">Jinray1386</span></a></li>
              <li><a href="https://zavistone.gumroad.com" target="_blank" rel="noopener"><span className="cl-name">Gumroad</span><span className="cl-handle">zavistone.gumroad.com</span></a></li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    {/* ───────────── 03 About ───────────── */}
    <section className="section section-about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-main">
            <p className="eyebrow"><span className="t-en">03 — About</span><span className="t-ko">03 — 소개</span></p>
            <h2 className="about-title">
              <span className="t-en">A studio built on clear criteria.</span>
              <span className="t-ko">명료한 기준 위에 세운 스튜디오.</span>
            </h2>
            <p className="about-lead">
              <span className="t-en">Zavistone is a studio that sets clear criteria amid the noise and accumulates digital assets whose value endures.</span>
              <span className="t-ko">자비스톤은 혼란 속에서 명료한 기준을 세워, 시간이 지나도 가치가 남는 디지털 자산을 축적하는 스튜디오입니다.</span>
            </p>
          </div>

          <ul className="principles">
            <li>
              <span className="p-num" aria-hidden="true">I</span>
              <span className="p-text t-en">Clear criteria over noise.</span>
              <span className="p-text t-ko">소음보다 명료한 기준을.</span>
            </li>
            <li>
              <span className="p-num" aria-hidden="true">II</span>
              <span className="p-text t-en">Assets that outlast the moment.</span>
              <span className="p-text t-ko">순간이 아닌 시간을 견디는 자산을.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

  </main>

  <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top">
        <a className="brand" href="#top" aria-label="ZAVISTONE — Home">
          <ZMark />
          <span className="brand-word">ZAVISTONE</span>
        </a>
        <nav className="footer-nav" aria-label="Footer">
          <a href="#assets"><span className="t-en">Assets</span><span className="t-ko">운영 자산</span></a>
          <a href="#channels"><span className="t-en">Channels</span><span className="t-ko">채널</span></a>
          <a href="#about"><span className="t-en">About</span><span className="t-ko">소개</span></a>
          <a href="/privacy/"><span className="t-en">Privacy</span><span className="t-ko">개인정보처리방침</span></a>
          <a href="/terms/"><span className="t-en">Terms</span><span className="t-ko">이용약관</span></a>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Zavistone</span>
        <span className="footer-mark">
          <span className="t-en">DIGITAL ASSET STUDIO</span>
          <span className="t-ko">디지털 자산 스튜디오</span>
        </span>
      </div>
    </div>
  </footer>
  </div>
  );
}
