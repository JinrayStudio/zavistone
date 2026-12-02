'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { OpportunityItem, ServiceItem } from '@/lib/types/platform';

export default function OpportunityClient({
  opportunities,
  services,
}: {
  opportunities: OpportunityItem[];
  services: ServiceItem[];
}) {
  const { lang } = useLanguage();
  const activeServices = services.filter((s) => s.active);

  return (
    <div>
      <section style={{ padding: '5rem 0 3.5rem', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
        <div className="zavi-container">
          <span className="zavi-eyebrow">OPPORTUNITY DISCOVERY & VALIDATION</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0 1rem' }}>
            {lang === 'ko'
              ? '글로벌 사업 기회 발굴 및 사업성 검증'
              : 'Discover & Validate Global Business Opportunities'}
          </h1>
          <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '720px', fontSize: '1.08rem' }}>
            {lang === 'ko'
              ? '국가별 시장 기회, 산업별 수요, 경쟁사 분석, 수익모델 설계, 시장 진입 전략까지 근거 기반의 실행 가능한 인사이트와 검증 서비스를 제공합니다.'
              : 'Evidence-based opportunity discovery, commercial feasibility validation, revenue modeling, and cross-border strategic connections.'}
          </p>
        </div>
      </section>

      <section style={{ padding: '4rem 0', background: 'var(--zavi-ivory)', color: 'var(--zavi-navy)' }}>
        <div className="zavi-container">
          <span className="zavi-eyebrow" style={{ color: '#8A7648' }}>
            {lang === 'ko' ? '핵심 검증 & 연결 서비스' : 'ADVISORY & VALIDATION SERVICES'}
          </span>
          <h2 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.5rem 0 2rem', color: 'var(--zavi-navy)' }}>
            {lang === 'ko' ? '맞춤형 사업 검증 프로그램' : 'Structured Opportunity Engagements'}
          </h2>

          <div className="bento-grid">
            {activeServices.map((srv) => (
              <div
                key={srv.id}
                className="bento-span-medium"
                style={{
                  background: '#fff',
                  border: '1px solid rgba(16,24,39,0.12)',
                  borderRadius: '12px',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', color: '#8A7648' }}>
                    {srv.delivery_period}
                  </span>
                  <h3 className="zavi-heading-serif" style={{ fontSize: '1.45rem', margin: '0.5rem 0 0.75rem' }}>
                    {lang === 'ko' && srv.name_ko ? srv.name_ko : srv.name_en}
                  </h3>
                  <p style={{ color: '#4B5563', fontSize: '0.92rem', marginBottom: '1rem' }}>
                    {lang === 'ko' && srv.description_ko ? srv.description_ko : srv.description_en}
                  </p>
                  <div style={{ fontWeight: 700, marginBottom: '1rem' }}>{srv.price_display}</div>
                  <ul style={{ paddingLeft: '1.1rem', margin: '0 0 1.5rem', color: '#374151', fontSize: '0.86rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {(lang === 'ko' && srv.deliverables_ko.length > 0 ? srv.deliverables_ko : srv.deliverables_en).map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <Link href={`/opportunity/${srv.slug}/`} className="zavi-btn-primary">
                  {lang === 'ko' ? '상세 범위 및 신청 →' : 'Scope & Request →'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4.5rem 0' }}>
        <div className="zavi-container">
          <span className="zavi-eyebrow">100-POINT EXPLAINABLE SCORING MODEL</span>
          <h2 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.5rem 0 0.75rem' }}>
            {lang === 'ko' ? '기회 레이더 평가 리스트' : 'Tracked Global Opportunity Candidates'}
          </h2>
          <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '720px', marginBottom: '2rem' }}>
            {lang === 'ko'
              ? '시장 수요(25), 성장성(20), 수익화(20), 진입 용이성(15), 경쟁 포지션(10), 근거 품질(10) 100점 기준 평가이며, 투자 수익률이나 사업 성공을 보장하지 않습니다.'
              : 'Scored across Market Demand (25), Growth (20), Monetization (20), Entry Feasibility (15), Competitive Position (10), and Evidence Quality (10). Scores do not represent guaranteed financial returns.'}
          </p>

          <div className="bento-grid">
            {opportunities.map((opp) => (
              <article key={opp.id} className="zavi-card bento-span-large">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span className="zavi-eyebrow">{opp.industry} · {opp.country}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--zavi-gold)', fontWeight: 700 }}>
                    {opp.evaluation_status} · {opp.total_score}/100
                  </span>
                </div>
                <h3 className="zavi-heading-serif" style={{ fontSize: '1.35rem', margin: '0 0 0.65rem' }}>
                  {lang === 'ko' && opp.title_ko ? opp.title_ko : opp.title_en}
                </h3>
                <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.92rem', marginBottom: '1rem' }}>
                  {lang === 'ko' && opp.summary_ko ? opp.summary_ko : opp.summary_en}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', fontSize: '0.76rem', color: 'var(--zavi-warm-gray)', background: 'rgba(16,24,39,0.55)', padding: '0.75rem', borderRadius: '6px' }}>
                  <div>Demand: {opp.score_market_demand}/25</div>
                  <div>Growth: {opp.score_growth_potential}/20</div>
                  <div>Monetization: {opp.score_monetization}/20</div>
                  <div>Entry: {opp.score_entry_feasibility}/15</div>
                  <div>Competition: {opp.score_competitive_position}/10</div>
                  <div>Evidence: {opp.score_evidence_quality}/10</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
