'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  PageBlock,
  OpportunityItem,
  ArticleItem,
  ServiceItem,
  VentureItem,
  AdSenseConfig,
} from '@/lib/types/platform';
import AdSlot from '@/components/AdSlot';

interface BlockRendererProps {
  blocks: PageBlock[];
  opportunities: OpportunityItem[];
  intelligenceArticles: ArticleItem[];
  withoutBordersArticles: ArticleItem[];
  services: ServiceItem[];
  ventures: VentureItem[];
  adsense: AdSenseConfig;
}

const SPAN_CLASS: Record<string, string> = {
  small: 'bento-span-small',
  medium: 'bento-span-medium',
  large: 'bento-span-large',
  wide: 'bento-span-wide',
  tall: 'bento-span-tall',
  full: 'bento-span-full',
};

const PAD_MAP: Record<string, string> = {
  none: '0',
  sm: '2.25rem 0',
  md: '4rem 0',
  lg: '5.5rem 0',
  xl: '7rem 0',
};

export default function BlockRenderer({
  blocks,
  opportunities,
  intelligenceArticles,
  withoutBordersArticles,
  services,
  ventures,
  adsense,
}: BlockRendererProps) {
  const { lang } = useLanguage();
  const [nlEmail, setNlEmail] = useState('');
  const [nlConsent, setNlConsent] = useState(false);
  const [nlStatus, setNlStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [nlMsg, setNlMsg] = useState('');
  const [intelCategory, setIntelCategory] = useState('ALL');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setNlStatus('loading');
    setNlMsg('');
    try {
      const res = await fetch('/api/newsletter/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: nlEmail, locale: lang, consent: nlConsent }),
      });
      const data = await res.json();
      if (res.ok) {
        setNlStatus('success');
        setNlEmail('');
        setNlMsg(lang === 'ko' ? '뉴스레터 구독이 완료되었습니다.' : 'Subscribed to ZAVISTONE Global Briefing.');
      } else {
        setNlStatus('error');
        setNlMsg(data.error || 'Subscription failed.');
      }
    } catch {
      setNlStatus('error');
      setNlMsg('Network error.');
    }
  };

  const tPick = (en?: string, ko?: string) => (lang === 'ko' && ko ? ko : en || '');

  const categories = ['ALL', ...Array.from(new Set(intelligenceArticles.map((a) => a.category)))];
  const filteredIntel =
    intelCategory === 'ALL'
      ? intelligenceArticles.slice(0, 7)
      : intelligenceArticles.filter((a) => a.category === intelCategory).slice(0, 7);

  return (
    <div>
      {blocks.map((block) => {
        const spanClass = SPAN_CLASS[block.grid_span] || 'bento-span-full';
        const padding = PAD_MAP[block.style_settings?.paddingY || 'lg'] || '5.5rem 0';
        const title = tPick(block.title_en, block.title_ko);
        const subtitle = tPick(block.subtitle_en, block.subtitle_ko);
        const body = tPick(block.body_en, block.body_ko);
        const ctaLabel = tPick(block.cta_label_en, block.cta_label_ko);
        const secCtaLabel = tPick(block.secondary_cta_label_en, block.secondary_cta_label_ko);

        if (block.block_type === 'divider') {
          return (
            <div key={block.id} className="zavi-container">
              <hr style={{ border: 'none', borderTop: '1px solid var(--zavi-border-subtle)', margin: '2rem 0' }} />
            </div>
          );
        }

        if (block.block_type === 'spacer') {
          return <div key={block.id} style={{ height: '3rem' }} />;
        }

        if (block.block_type === 'adsense') {
          const pid = (block.data?.placementId as string) || 'ad-home-1';
          return (
            <div key={block.id} className="zavi-container">
              <AdSlot adsense={adsense} placementId={pid} />
            </div>
          );
        }

        if (block.block_type === 'hero') {
          const indexItems = [
            { code: '01', name: 'Opportunity', sub: lang === 'ko' ? '시장 기회 발굴 · 검증' : 'Discovery & Validation', href: '/opportunity/' },
            { code: '02', name: 'Intelligence', sub: lang === 'ko' ? '글로벌 시장 · 산업 분석' : 'Global Markets & AI Briefs', href: '/intelligence/' },
            { code: '03', name: 'Without Borders', sub: lang === 'ko' ? '국경 없는 독립 비즈니스' : 'Independent Global Living', href: '/without-borders/' },
            { code: '04', name: 'Ventures', sub: 'SEARFIT · JINRAY STUDIO · VASO', href: '/ventures/' },
          ];

          return (
            <section key={block.id} className="zavi-hero-surface" style={{ padding: '6.5rem 0 5.5rem' }}>
              <div className="zavi-container">
                <div className="bento-grid" style={{ alignItems: 'center', gap: '2.5rem' }}>
                  <div className="bento-span-wide" style={{ gridColumn: 'span 7' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(185, 167, 123, 0.35)',
                        background: 'rgba(185, 167, 123, 0.08)',
                        marginBottom: '1.5rem',
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--zavi-gold)' }} />
                      <span className="zavi-eyebrow" style={{ fontSize: '0.7rem' }}>{subtitle}</span>
                    </div>

                    <h1
                      className="zavi-heading-serif"
                      style={{
                        fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)',
                        color: 'var(--zavi-ivory)',
                        margin: '0 0 1.5rem',
                        lineHeight: 1.08,
                      }}
                    >
                      {title}
                    </h1>

                    <p
                      style={{
                        fontSize: 'clamp(1.05rem, 1.4vw, 1.22rem)',
                        color: '#CBD2DF',
                        maxWidth: '620px',
                        lineHeight: 1.75,
                        marginBottom: '2.4rem',
                      }}
                    >
                      {body}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                      {ctaLabel && block.cta_href && (
                        <Link href={block.cta_href} className="zavi-btn-primary">
                          {ctaLabel} →
                        </Link>
                      )}
                      {secCtaLabel && block.secondary_cta_href && (
                        <Link href={block.secondary_cta_href} className="zavi-btn-secondary">
                          {secCtaLabel}
                        </Link>
                      )}
                    </div>
                  </div>

                  <div className="bento-span-medium" style={{ gridColumn: 'span 5' }}>
                    <div className="zavi-glass-panel">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid rgba(185,167,123,0.2)' }}>
                        <span className="zavi-eyebrow">PLATFORM ARCHITECTURE</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>JINRAY · GLOBAL</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        {indexItems.map((it) => (
                          <Link
                            key={it.code}
                            href={it.href}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '0.75rem 0.9rem',
                              borderRadius: '8px',
                              background: 'rgba(16, 24, 39, 0.65)',
                              border: '1px solid rgba(168, 164, 155, 0.14)',
                              textDecoration: 'none',
                              color: 'var(--zavi-ivory)',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                              <span style={{ fontFamily: 'var(--font-serif)', color: 'var(--zavi-gold)', fontSize: '0.95rem', fontWeight: 600 }}>
                                {it.code}
                              </span>
                              <div>
                                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{it.name}</div>
                                <div style={{ fontSize: '0.76rem', color: 'var(--zavi-warm-gray)' }}>{it.sub}</div>
                              </div>
                            </div>
                            <span style={{ color: 'var(--zavi-gold)', fontSize: '0.85rem' }}>→</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'opportunity_radar') {
          return (
            <section key={block.id} style={{ padding, borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <div className="zavi-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.5rem' }}>
                  <div>
                    <span className="zavi-eyebrow">{subtitle}</span>
                    <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)', margin: '0.5rem 0 0.65rem' }}>
                      {title}
                    </h2>
                    <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '640px', margin: 0 }}>{body}</p>
                  </div>
                  {ctaLabel && block.cta_href && (
                    <Link href={block.cta_href} className="zavi-btn-secondary">
                      {ctaLabel} →
                    </Link>
                  )}
                </div>

                <div className="bento-grid">
                  {opportunities.slice(0, 4).map((opp) => (
                    <article key={opp.id} className="zavi-card bento-span-large" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
                          <span className="zavi-eyebrow">{opp.industry} · {opp.country}</span>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              padding: '0.24rem 0.65rem',
                              borderRadius: '999px',
                              background: 'rgba(185, 167, 123, 0.12)',
                              border: '1px solid rgba(185, 167, 123, 0.35)',
                              color: 'var(--zavi-gold)',
                              fontWeight: 600,
                            }}
                          >
                            {opp.evaluation_status} · {opp.total_score}/100
                          </span>
                        </div>
                        <h3 className="zavi-heading-serif" style={{ fontSize: '1.45rem', margin: '0 0 0.75rem', color: 'var(--zavi-ivory)' }}>
                          {tPick(opp.title_en, opp.title_ko)}
                        </h3>
                        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                          {tPick(opp.summary_en, opp.summary_ko)}
                        </p>
                      </div>

                      <div>
                        <div className="zavi-score-track" style={{ marginBottom: '0.85rem' }}>
                          <div className="zavi-score-fill" style={{ width: `${opp.total_score}%` }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--zavi-warm-gray)' }}>
                          <span>Source: {opp.source_name || 'ZAVISTONE Research'}</span>
                          <Link href="/opportunity/" style={{ color: 'var(--zavi-gold)', textDecoration: 'none', fontWeight: 600 }}>
                            {lang === 'ko' ? '평가 상세 보기 →' : 'View Evaluation →'}
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'strategic_divisions') {
          const divisions = [
            {
              code: '01',
              span: 'bento-span-large',
              eyebrow: 'CORE ENGINE',
              name: 'Opportunity',
              desc_en: 'Global market opportunity discovery, commercial feasibility validation, and custom market entry blueprints.',
              desc_ko: '글로벌 사업 기회 발굴, 수요 및 사업성 검증, 맞춤형 시장 진입 전략 수립.',
              href: '/opportunity/',
            },
            {
              code: '02',
              span: 'bento-span-large',
              eyebrow: 'GLOBAL RADAR',
              name: 'Intelligence',
              desc_en: 'Cross-border market briefs, emerging industries, AI, technology, and digital economy research.',
              desc_ko: '글로벌 시장, 신흥 산업, AI, 테크놀로지 및 디지털 경제 인텔리전스 발행.',
              href: '/intelligence/',
            },
            {
              code: '03',
              span: 'bento-span-medium',
              eyebrow: 'WORK ANYWHERE',
              name: 'Without Borders',
              desc_en: 'Field notes on independent global business operations and digital nomad living.',
              desc_ko: '국경 없는 독립 비즈니스 운영과 글로벌 라이프스타일 필드 노트.',
              href: '/without-borders/',
            },
            {
              code: '04',
              span: 'bento-span-medium',
              eyebrow: 'DIGITAL PORTFOLIO',
              name: 'Ventures',
              desc_en: 'Turning validated opportunities into operating digital brands including SEARFIT, JINRAY STUDIO, and VASO.',
              desc_ko: '검증된 기회를 SEARFIT, JINRAY STUDIO, VASO 등 실제 디지털 서비스로 구축.',
              href: '/ventures/',
            },
            {
              code: '05',
              span: 'bento-span-medium',
              eyebrow: 'B2B NETWORK',
              name: 'Strategic Connection',
              desc_en: 'Vetted global suppliers, manufacturers, distributors, and local execution partners.',
              desc_ko: '글로벌 공급사, 제조사, 유통사 및 현지 파트너 발굴·연결 지원.',
              href: '/opportunity/connect/',
            },
          ];

          return (
            <section
              key={block.id}
              style={{
                padding,
                backgroundColor: 'var(--zavi-charcoal)',
                borderBottom: '1px solid var(--zavi-border-subtle)',
              }}
            >
              <div className="zavi-container">
                <div style={{ marginBottom: '2.5rem' }}>
                  <span className="zavi-eyebrow">{subtitle}</span>
                  <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)', margin: '0.5rem 0 0.65rem' }}>
                    {title}
                  </h2>
                  <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '640px', margin: 0 }}>{body}</p>
                </div>

                <div className="bento-grid">
                  {divisions.map((div) => (
                    <Link
                      key={div.name}
                      href={div.href}
                      className={`zavi-card ${div.span}`}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: '1rem',
                          right: '1.5rem',
                          fontFamily: 'var(--font-serif)',
                          fontSize: '3.2rem',
                          fontWeight: 700,
                          color: 'rgba(185, 167, 123, 0.08)',
                          lineHeight: 1,
                          pointerEvents: 'none',
                        }}
                      >
                        {div.code}
                      </span>
                      <div>
                        <span className="zavi-eyebrow">{div.code} · {div.eyebrow}</span>
                        <h3 className="zavi-heading-serif" style={{ fontSize: '1.6rem', margin: '0.65rem 0 0.75rem', color: 'var(--zavi-ivory)' }}>
                          {div.name}
                        </h3>
                        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.93rem' }}>
                          {lang === 'ko' ? div.desc_ko : div.desc_en}
                        </p>
                      </div>
                      <span style={{ marginTop: '1.5rem', color: 'var(--zavi-gold)', fontSize: '0.84rem', fontWeight: 600 }}>
                        {lang === 'ko' ? '자세히 보기 →' : 'Explore Division →'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'intelligence_feed') {
          const leadArticle = filteredIntel[0];
          const restArticles = filteredIntel.slice(1);

          return (
            <section key={block.id} style={{ padding, borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <div className="zavi-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <span className="zavi-eyebrow">{subtitle}</span>
                    <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)', margin: '0.5rem 0 0.5rem' }}>
                      {title}
                    </h2>
                    <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '620px', margin: 0 }}>{body}</p>
                  </div>
                  {ctaLabel && block.cta_href && (
                    <Link href={block.cta_href} className="zavi-btn-secondary">
                      {ctaLabel} →
                    </Link>
                  )}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setIntelCategory(cat)}
                      style={{
                        padding: '0.45rem 0.95rem',
                        borderRadius: '999px',
                        fontSize: '0.76rem',
                        cursor: 'pointer',
                        border: '1px solid var(--zavi-border-gold)',
                        background: intelCategory === cat ? 'var(--zavi-gold)' : 'transparent',
                        color: intelCategory === cat ? 'var(--zavi-navy)' : 'var(--zavi-ivory)',
                        fontWeight: 600,
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="bento-grid">
                  {leadArticle && (
                    <Link
                      href={`/intelligence/${leadArticle.slug}/`}
                      className="zavi-card bento-span-full"
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem',
                        alignItems: 'center',
                        padding: '2.25rem',
                      }}
                    >
                      <div
                        style={{
                          minHeight: '220px',
                          borderRadius: '10px',
                          backgroundImage: `linear-gradient(135deg, rgba(16,24,39,0.25), rgba(16,24,39,0.65)), url('${leadArticle.featured_image || '/hero-bg.jpg'}')`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          border: '1px solid rgba(185,167,123,0.22)',
                        }}
                      />
                      <div>
                        <span className="zavi-eyebrow">FEATURED BRIEF · {leadArticle.category}</span>
                        <h3 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', margin: '0.65rem 0 0.85rem' }}>
                          {tPick(leadArticle.title_en, leadArticle.title_ko)}
                        </h3>
                        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.96rem', marginBottom: '1.25rem' }}>
                          {tPick(leadArticle.summary_en, leadArticle.summary_ko)}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--zavi-gold)', fontWeight: 600 }}>
                          <span>{leadArticle.published_at?.slice(0, 10)}</span>
                          <span>{lang === 'ko' ? '전체 리포트 읽기 →' : 'Read Full Brief →'}</span>
                        </div>
                      </div>
                    </Link>
                  )}

                  {restArticles.map((art) => (
                    <Link
                      key={art.slug}
                      href={`/intelligence/${art.slug}/`}
                      className="zavi-card bento-span-medium"
                      style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                          <span className="zavi-eyebrow">{art.category}</span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>
                            {art.published_at?.slice(0, 10)}
                          </span>
                        </div>
                        <h3 className="zavi-heading-serif" style={{ fontSize: '1.25rem', margin: '0 0 0.65rem', color: 'var(--zavi-ivory)' }}>
                          {tPick(art.title_en, art.title_ko)}
                        </h3>
                        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.88rem' }}>
                          {tPick(art.summary_en, art.summary_ko)}
                        </p>
                      </div>
                      <span style={{ marginTop: '1rem', color: 'var(--zavi-gold)', fontSize: '0.82rem', fontWeight: 600 }}>
                        {lang === 'ko' ? '리포트 읽기 →' : 'Read Brief →'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'service_grid') {
          const activeServices = services.filter((s) => s.active);
          return (
            <section
              key={block.id}
              style={{
                padding,
                background: 'var(--zavi-ivory)',
                color: 'var(--zavi-navy)',
              }}
            >
              <div className="zavi-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
                  <div>
                    <span className="zavi-eyebrow" style={{ color: '#8A7648' }}>{subtitle}</span>
                    <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)', margin: '0.5rem 0 0.5rem', color: 'var(--zavi-navy)' }}>
                      {title}
                    </h2>
                    <p style={{ color: 'var(--zavi-text-muted-light)', maxWidth: '640px', margin: 0 }}>{body}</p>
                  </div>
                  {ctaLabel && block.cta_href && (
                    <Link
                      href={block.cta_href}
                      style={{
                        padding: '0.75rem 1.35rem',
                        borderRadius: '6px',
                        border: '1px solid var(--zavi-navy)',
                        color: 'var(--zavi-navy)',
                        textDecoration: 'none',
                        fontWeight: 600,
                        fontSize: '0.86rem',
                      }}
                    >
                      {ctaLabel} →
                    </Link>
                  )}
                </div>

                <div className="bento-grid">
                  {activeServices.map((srv) => (
                    <div
                      key={srv.id}
                      className="bento-span-medium"
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid rgba(16,24,39,0.1)',
                        borderTop: '3px solid var(--zavi-gold)',
                        borderRadius: '14px',
                        padding: '2rem',
                        boxShadow: '0 14px 36px rgba(16,24,39,0.06)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8A7648' }}>
                          {srv.delivery_period}
                        </div>
                        <h3 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: '0.5rem 0 0.7rem', color: 'var(--zavi-navy)' }}>
                          {tPick(srv.name_en, srv.name_ko)}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: '#4B5563', marginBottom: '1.15rem' }}>
                          {tPick(srv.description_en, srv.description_ko)}
                        </p>
                        <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--zavi-navy)', padding: '0.65rem 0', borderTop: '1px solid rgba(16,24,39,0.08)', borderBottom: '1px solid rgba(16,24,39,0.08)', marginBottom: '1rem' }}>
                          {srv.price_display}
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', fontSize: '0.84rem', color: '#374151', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                          {(lang === 'ko' && srv.deliverables_ko.length > 0 ? srv.deliverables_ko : srv.deliverables_en).slice(0, 4).map((d, i) => (
                            <li key={i}>✓ {d}</li>
                          ))}
                        </ul>
                      </div>
                      <Link href={`/opportunity/${srv.slug}/`} className="zavi-btn-primary">
                        {lang === 'ko' ? '상세 범위 및 신청 →' : 'View Scope & Request →'}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'without_borders') {
          return (
            <section key={block.id} style={{ padding, borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <div className="zavi-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
                  <div>
                    <span className="zavi-eyebrow">{subtitle}</span>
                    <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', margin: '0.5rem 0 0.5rem' }}>
                      {title}
                    </h2>
                    <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '620px', margin: 0 }}>{body}</p>
                  </div>
                  {ctaLabel && block.cta_href && (
                    <Link href={block.cta_href} className="zavi-btn-secondary">
                      {ctaLabel} →
                    </Link>
                  )}
                </div>

                <div className="bento-grid">
                  {withoutBordersArticles.slice(0, 3).map((art) => (
                    <Link
                      key={art.slug}
                      href={`/without-borders/${art.slug}/`}
                      className="zavi-card bento-span-large"
                      style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        backgroundImage: `linear-gradient(135deg, rgba(16,24,39,0.92), rgba(23,25,29,0.82)), url('${art.featured_image || '/hero-bg.jpg'}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    >
                      <span className="zavi-eyebrow">{art.category}</span>
                      <h3 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: '0.65rem 0 0.75rem' }}>
                        {tPick(art.title_en, art.title_ko)}
                      </h3>
                      <p style={{ color: '#CBD2DF', fontSize: '0.92rem' }}>
                        {tPick(art.summary_en, art.summary_ko)}
                      </p>
                      <span style={{ display: 'inline-block', marginTop: '1rem', color: 'var(--zavi-gold)', fontSize: '0.84rem', fontWeight: 600 }}>
                        {lang === 'ko' ? '필드 노트 읽기 →' : 'Read Field Note →'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'venture_grid') {
          return (
            <section key={block.id} style={{ padding, background: 'var(--zavi-charcoal)', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <div className="zavi-container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
                  <div>
                    <span className="zavi-eyebrow">{subtitle}</span>
                    <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', margin: '0.5rem 0 0.5rem' }}>
                      {title}
                    </h2>
                    <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '620px', margin: 0 }}>{body}</p>
                  </div>
                  {ctaLabel && block.cta_href && (
                    <Link href={block.cta_href} className="zavi-btn-secondary">
                      {ctaLabel} →
                    </Link>
                  )}
                </div>

                <div className="bento-grid">
                  {ventures.map((v) => (
                    <Link
                      key={v.slug}
                      href={`/ventures/${v.slug}/`}
                      className="zavi-card bento-span-medium"
                      style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                          <span className="zavi-eyebrow">{v.category}</span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)', border: '1px solid var(--zavi-border-gold)', padding: '0.18rem 0.55rem', borderRadius: '999px' }}>
                            {v.status}
                          </span>
                        </div>
                        <h3 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: '0 0 0.6rem' }}>{v.name}</h3>
                        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.9rem' }}>
                          {tPick(v.tagline_en, v.tagline_ko)}
                        </p>
                      </div>
                      <span style={{ marginTop: '1.25rem', color: 'var(--zavi-gold)', fontSize: '0.82rem', fontWeight: 600 }}>
                        {lang === 'ko' ? '벤처 상세 →' : 'View Venture →'}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'newsletter') {
          return (
            <section key={block.id} style={{ padding, borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <div className="zavi-container">
                <div className="zavi-glass-panel" style={{ maxWidth: '860px', margin: '0 auto', padding: '2.75rem' }}>
                  <span className="zavi-eyebrow">{subtitle}</span>
                  <h2 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.6rem 0 0.75rem' }}>
                    {title}
                  </h2>
                  <p style={{ color: 'var(--zavi-warm-gray)', marginBottom: '1.5rem' }}>{body}</p>

                  <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <input
                        type="email"
                        required
                        value={nlEmail}
                        onChange={(e) => setNlEmail(e.target.value)}
                        placeholder={lang === 'ko' ? '이메일 주소를 입력하세요' : 'Enter your email address'}
                        aria-label="Email address"
                        style={{
                          flex: '1 1 260px',
                          padding: '0.9rem 1rem',
                          borderRadius: '6px',
                          border: '1px solid var(--zavi-border-subtle)',
                          background: 'var(--zavi-navy)',
                          color: 'var(--zavi-ivory)',
                        }}
                      />
                      <button type="submit" disabled={nlStatus === 'loading'} className="zavi-btn-primary">
                        {ctaLabel || (lang === 'ko' ? '구독 신청' : 'Subscribe')}
                      </button>
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--zavi-warm-gray)' }}>
                      <input
                        type="checkbox"
                        checked={nlConsent}
                        onChange={(e) => setNlConsent(e.target.checked)}
                        required
                      />
                      <span>
                        {lang === 'ko'
                          ? '개인정보처리방침에 동의하며, 글로벌 인텔리전스 브리핑 이메일 수신에 동의합니다.'
                          : 'I agree to the Privacy Policy and consent to receive ZAVISTONE briefing emails.'}
                      </span>
                    </label>

                    {nlMsg && (
                      <p style={{ fontSize: '0.85rem', color: nlStatus === 'error' ? '#F87171' : 'var(--zavi-gold)', margin: 0 }}>
                        {nlMsg}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </section>
          );
        }

        if (block.block_type === 'contact_cta') {
          return (
            <section key={block.id} className="zavi-hero-surface" style={{ padding, textAlign: block.style_settings?.align || 'center' }}>
              <div className="zavi-container">
                <div style={{ maxWidth: '720px', margin: '0 auto' }}>
                  <span className="zavi-eyebrow">{subtitle}</span>
                  <h2 className="zavi-heading-serif" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.85rem)', margin: '0.75rem 0 1rem' }}>
                    {title}
                  </h2>
                  <p style={{ color: '#CBD2DF', marginBottom: '2.2rem', fontSize: '1.05rem' }}>{body}</p>
                  {ctaLabel && block.cta_href && (
                    <Link href={block.cta_href} className="zavi-btn-primary">
                      {ctaLabel} →
                    </Link>
                  )}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={block.id} style={{ padding }}>
            <div className="zavi-container">
              <div className="bento-grid">
                <div className={`zavi-card ${spanClass}`} style={{ textAlign: block.style_settings?.align || 'left' }}>
                  {subtitle && <span className="zavi-eyebrow">{subtitle}</span>}
                  {title && (
                    <h2 className="zavi-heading-serif" style={{ fontSize: '1.8rem', margin: '0.5rem 0 0.85rem' }}>
                      {title}
                    </h2>
                  )}
                  {body && <p style={{ color: 'var(--zavi-warm-gray)', whiteSpace: 'pre-line' }}>{body}</p>}
                  {ctaLabel && block.cta_href && (
                    <div style={{ marginTop: '1.25rem' }}>
                      <Link href={block.cta_href} className="zavi-btn-primary">
                        {ctaLabel}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
