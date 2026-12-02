'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ArticleItem, AdSenseConfig } from '@/lib/types/platform';
import { SignalItem } from '@/lib/types/content';
import AdSlot from '@/components/AdSlot';

export default function IntelligenceClient({
  articles,
  signals,
  adsense,
}: {
  articles: ArticleItem[];
  signals: SignalItem[];
  adsense: AdSenseConfig;
}) {
  const { lang } = useLanguage();
  const [category, setCategory] = useState('ALL');

  const categories = ['ALL', ...Array.from(new Set(articles.map((a) => a.category)))];
  const filtered = category === 'ALL' ? articles : articles.filter((a) => a.category === category);

  return (
    <div>
      <section style={{ padding: '5rem 0 3.5rem', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
        <div className="zavi-container">
          <span className="zavi-eyebrow">ZAVISTONE INTELLIGENCE</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0 1rem' }}>
            {lang === 'ko'
              ? '글로벌 시장 정보 및 비즈니스 인텔리전스'
              : 'Global Market Intelligence & Research Briefs'}
          </h1>
          <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '720px', fontSize: '1.08rem' }}>
            {lang === 'ko'
              ? '글로벌 시장, 신흥 산업, AI, 테크놀로지, 디지털 경제, 지속가능성 전반에 걸친 출처 검증 기반 분석 콘텐츠입니다.'
              : 'Source-verified briefs across global markets, emerging industries, AI, technology, digital economy, and cross-border opportunities.'}
          </p>
        </div>
      </section>

      <section style={{ padding: '3.5rem 0' }}>
        <div className="zavi-container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  border: '1px solid var(--zavi-border-gold)',
                  background: category === cat ? 'var(--zavi-gold)' : 'transparent',
                  color: category === cat ? 'var(--zavi-navy)' : 'var(--zavi-ivory)',
                  fontWeight: 600,
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="bento-grid">
            {filtered.map((art, idx) => (
              <Link
                key={art.slug}
                href={`/intelligence/${art.slug}/`}
                className={`zavi-card ${idx === 0 ? 'bento-span-wide' : 'bento-span-medium'}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <span className="zavi-eyebrow">{art.category}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>
                      {art.verification_status}
                    </span>
                  </div>
                  <h2 className="zavi-heading-serif" style={{ fontSize: idx === 0 ? '1.75rem' : '1.25rem', margin: '0 0 0.7rem' }}>
                    {lang === 'ko' && art.title_ko ? art.title_ko : art.title_en}
                  </h2>
                  <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.9rem' }}>
                    {lang === 'ko' && art.summary_ko ? art.summary_ko : art.summary_en}
                  </p>
                </div>
                <div style={{ marginTop: '1.2rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--zavi-warm-gray)' }}>
                  <span>{art.published_at?.slice(0, 10)}</span>
                  <span style={{ color: 'var(--zavi-gold)', fontWeight: 600 }}>Read →</span>
                </div>
              </Link>
            ))}
          </div>

          <AdSlot adsense={adsense} placementId="ad-intel-list" />
        </div>
      </section>

      <section style={{ padding: '4rem 0', background: 'var(--zavi-charcoal)', borderTop: '1px solid var(--zavi-border-subtle)' }}>
        <div className="zavi-container">
          <span className="zavi-eyebrow">GLOBAL SIGNAL RADAR</span>
          <h2 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.5rem 0 0.75rem' }}>
            {lang === 'ko' ? '실시간 수집 시그널 피드' : 'Collected Market & Technology Signals'}
          </h2>
          <p style={{ color: 'var(--zavi-warm-gray)', marginBottom: '2rem', maxWidth: '680px' }}>
            {signals.length > 0
              ? lang === 'ko'
                ? '공식 기관 및 검증된 RSS 피드에서 수집·스코어링된 최신 시그널입니다.'
                : 'Signals collected and scored from configured public feeds.'
              : lang === 'ko'
                ? '현재 대기 중인 수집 시그널이 없습니다. 관리자 Signal Radar에서 수동 또는 예약 스캔을 실행할 수 있습니다.'
                : 'No live signals collected yet in this session. Trigger a scan in Control Center → Signal Radar.'}
          </p>

          {signals.length > 0 && (
            <div className="bento-grid">
              {signals.map((sig, i) => (
                <a
                  key={sig.dedupe_key || i}
                  href={sig.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zavi-card bento-span-large"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span className="zavi-eyebrow">{sig.source_name} · {sig.source_type}</span>
                    <span style={{ color: 'var(--zavi-gold)', fontSize: '0.78rem', fontWeight: 700 }}>
                      Score {sig.total_score}/100
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 600, margin: '0 0 0.5rem' }}>{sig.title}</h3>
                  <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.86rem', margin: 0 }}>
                    {sig.summary?.slice(0, 180)}
                  </p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
