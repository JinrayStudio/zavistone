'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { lang } = useLanguage();

  const values = [
    'Discovery',
    'Intelligence',
    'Validation',
    'Connection',
    'Independence',
    'Global Expansion',
    'Evidence-based Decisions',
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1 }}>
        <section style={{ padding: '5rem 0 3.5rem', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
          <div className="zavi-container" style={{ maxWidth: '900px' }}>
            <span className="zavi-eyebrow">ABOUT ZAVISTONE</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0 1.25rem' }}>
              Global Opportunity Intelligence
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--zavi-gold)', marginBottom: '1.25rem' }}>
              Discover Opportunities. Build Without Borders.
            </p>
            <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '1.05rem', lineHeight: 1.8 }}>
              {lang === 'ko'
                ? 'ZAVISTONE은 JINRAY가 설립한 독립 글로벌 비즈니스 플랫폼입니다. 글로벌 시장의 새로운 기회를 발견하고, 실제 사업 가능성을 검증하며, 사람과 자원을 연결하여 아이디어를 현실적인 비즈니스로 발전시킵니다.'
                : 'Founded by JINRAY, ZAVISTONE is an independent global opportunity intelligence and venture platform. We explore emerging markets, validate business opportunities, and connect people and resources to turn ideas into action.'}
            </p>
          </div>
        </section>

        <section style={{ padding: '4rem 0' }}>
          <div className="zavi-container">
            <span className="zavi-eyebrow">CORE PRINCIPLES</span>
            <h2 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.5rem 0 2rem' }}>
              {lang === 'ko' ? '7가지 핵심 가치' : 'Seven Core Values'}
            </h2>
            <div className="bento-grid">
              {values.map((v, i) => (
                <div key={v} className="zavi-card bento-span-small">
                  <div style={{ fontSize: '0.75rem', color: 'var(--zavi-gold)', marginBottom: '0.4rem' }}>0{i + 1}</div>
                  <div className="zavi-heading-serif" style={{ fontSize: '1.2rem' }}>{v}</div>
                </div>
              ))}
            </div>

            <div className="zavi-card" style={{ marginTop: '3rem' }}>
              <span className="zavi-eyebrow">TRANSPARENCY NOTICE</span>
              <p style={{ color: 'var(--zavi-warm-gray)', margin: '0.6rem 0 0', fontSize: '0.92rem' }}>
                {lang === 'ko'
                  ? 'ZAVISTONE은 독립적인 시장 조사, 사업성 검증, 디지털 미디어 및 벤처 구축 플랫폼이며, 인가된 금융투자업자나 자산운용사가 아닙니다.'
                  : 'ZAVISTONE operates as an independent market research, business validation, digital media, and venture building platform, and is not a licensed investment fund or financial institution.'}
              </p>
            </div>

            <div style={{ marginTop: '2.5rem' }}>
              <Link href="/contact/" className="zavi-btn-primary">
                {lang === 'ko' ? '문의하기 →' : 'Connect With Us →'}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
