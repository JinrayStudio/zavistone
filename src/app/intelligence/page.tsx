'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { SignalItem } from '@/lib/types/content';
import styles from './page.module.css';

// Initial fallback signals for instant rendering
const initialSignals: SignalItem[] = [
  {
    title: 'NVIDIA Blackwell Ultra Projections & Sovereign AI Compute Infrastructure',
    summary: 'Analysis of nationwide sovereign compute cluster allocations and aggregate data center power purchase agreements driving structural semiconductor valuation.',
    source_name: 'MIT Technology Review',
    source_url: 'https://technologyreview.com',
    source_type: 'Tier 1',
    published_at: new Date().toISOString(),
    collected_at: new Date().toISOString(),
    category: 'AI & Compute',
    impact_score: 25,
    novelty_score: 20,
    market_score: 20,
    trend_score: 15,
    source_score: 10,
    searfit_score: 5,
    total_score: 95,
    status: 'selected',
    dedupe_key: 'nvda-blackwell-sovereign',
  },
  {
    title: 'SEC EDGAR Guidance on Institutional Real-World Asset Tokenization Rails',
    summary: 'Clarification regarding compliant cryptographic asset custody frameworks, proof of solvency verification, and enterprise settlement infrastructure.',
    source_name: 'SEC EDGAR Releases',
    source_url: 'https://sec.gov',
    source_type: 'Tier 1',
    published_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    collected_at: new Date().toISOString(),
    category: 'Regulation & Policy',
    impact_score: 22,
    novelty_score: 18,
    market_score: 20,
    trend_score: 12,
    source_score: 10,
    searfit_score: 5,
    total_score: 87,
    status: 'selected',
    dedupe_key: 'sec-edgar-rwa-guidance',
  },
  {
    title: 'Federal Reserve Policy Shift on Overnight Reverse Repo Liquidity Dynamics',
    summary: 'Macro liquidity transmission mechanisms and quantitative tightening terminal balance implications for digital asset reserve treasuries.',
    source_name: 'Federal Reserve News',
    source_url: 'https://federalreserve.gov',
    source_type: 'Tier 1',
    published_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    collected_at: new Date().toISOString(),
    category: 'Macro Economy',
    impact_score: 20,
    novelty_score: 18,
    market_score: 18,
    trend_score: 12,
    source_score: 10,
    searfit_score: 4,
    total_score: 82,
    status: 'selected',
    dedupe_key: 'fed-liquidity-transmission',
  },
  {
    title: 'OpenAI Frontier Multi-Agent Reasoning Architecture Deployment',
    summary: 'Benchmarking autonomous multi-agent code orchestration and recursive reasoning pipelines across enterprise SaaS infrastructure.',
    source_name: 'OpenAI News',
    source_url: 'https://openai.com',
    source_type: 'Tier 1',
    published_at: new Date(Date.now() - 3600000 * 20).toISOString(),
    collected_at: new Date().toISOString(),
    category: 'AI Infrastructure',
    impact_score: 20,
    novelty_score: 17,
    market_score: 16,
    trend_score: 14,
    source_score: 10,
    searfit_score: 8,
    total_score: 85,
    status: 'selected',
    dedupe_key: 'openai-reasoning-agents',
  },
];

export default function IntelligencePage() {
  const { t } = useLanguage();
  const [signals, setSignals] = useState<SignalItem[]>(initialSignals);

  useEffect(() => {
    // Attempt to fetch fresh signals from API
    fetch('/api/signals')
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error('API unavailable');
      })
      .then((data) => {
        if (data.signals && data.signals.length > 0) {
          setSignals(data.signals);
        }
      })
      .catch(() => {
        // Retain fallback signals on error
      });
  }, []);

  return (
    <div className={styles.wrapper}>
      <Header />

      <main className={styles.main}>
        {/* ================================================
            PAGE HERO
            ================================================ */}
        <section className={styles.heroSection}>
          <div className="zavi-container">
            <div className={styles.heroContent}>
              <div className={styles.betaPill}>{t.intelligence.eyebrow}</div>
              <h1 className={styles.heroTitle}>{t.intelligence.title}</h1>
              <p className={styles.heroSubtitle}>{t.intelligence.subtitle}</p>

              <div className={styles.radarMetaBar}>
                <div className={styles.metaItem}>
                  <span className={styles.liveDot}>●</span>
                  <span className={styles.metaText}>{t.intelligence.liveBadge}</span>
                </div>
                <div className={styles.metaDivider}>|</div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Autonomous Scans:</span>
                  <span className={styles.metaVal}>Tier 1 & Tier 2 Feeds</span>
                </div>
                <div className={styles.metaDivider}>|</div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Scoring Standard:</span>
                  <span className={styles.metaVal}>100-Point Algorithmic Filter</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            LIVE SIGNALS RADAR GRID
            ================================================ */}
        <section className={styles.signalsSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeaderRow}>
              <div>
                <h2 className={styles.sectionHeading}>Filtered Signal Discoveries</h2>
                <p className={styles.sectionSub}>Evaluated for impact, novelty, compute relevance, and cultural momentum.</p>
              </div>
              <Link href="/admin/signals" className={styles.adminLink}>
                Admin Engine Portal ↗
              </Link>
            </div>

            <div className={styles.signalsGrid}>
              {signals.map((signal) => {
                const isHigh = signal.total_score >= 80;
                const isWatch = signal.total_score >= 65 && signal.total_score < 80;

                return (
                  <div key={signal.dedupe_key} className={`${styles.signalCard} zavi-card`}>
                    <div className={styles.cardHeader}>
                      <span className={`${styles.scorePill} ${isHigh ? styles.highPill : isWatch ? styles.watchPill : styles.lowPill}`}>
                        {signal.total_score} PTS • {isHigh ? t.intelligence.highSignalBadge : isWatch ? t.intelligence.watchBadge : t.intelligence.ignoreBadge}
                      </span>
                      <span className={styles.sourceTag}>{signal.source_name} ({signal.source_type})</span>
                    </div>

                    <h3 className={styles.signalTitle}>{signal.title}</h3>
                    <p className={styles.signalSummary}>{signal.summary}</p>

                    {/* Breakdown */}
                    <div className={styles.scoreBreakdown}>
                      <span>Impact: {signal.impact_score}/25</span>
                      <span>Novelty: {signal.novelty_score}/20</span>
                      <span>Market: {signal.market_score}/20</span>
                      <span>Trend: {signal.trend_score}/15</span>
                    </div>

                    <div className={styles.cardFooter}>
                      <span className={styles.categoryBadge}>{signal.category}</span>
                      <a
                        href={signal.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.sourceLink}
                      >
                        {t.common.viewSource}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================
            STRATEGIC BRIEFINGS SECTION
            ================================================ */}
        <section className={styles.reportsSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className="zavi-eyebrow">Deep Analysis</span>
                <h2 className={styles.sectionHeading}>Long-Form Strategic Briefings</h2>
                <p className={styles.sectionSub}>In-depth research whitepapers derived from high-conviction signal clusters.</p>
              </div>
              <Link href="/journal" className="zavi-btn-secondary">
                Explore Full Journal →
              </Link>
            </div>

            <div className={styles.briefingsGrid}>
              <div className={`${styles.briefingCard} zavi-card`}>
                <span className={styles.briefingCategory}>Strategic Alpha</span>
                <h3 className={styles.briefingTitle}>
                  The Ascendance of the Intelligence Standard and Financialization of Compute
                </h3>
                <p className={styles.briefingDesc}>
                  Strategic intelligence on the macro transition from Labor-Capital to Intelligence-Compute production model. Defining compute reserve metrics.
                </p>
                <Link href="/journal/intelligence-standard-2026" className={styles.briefingLink}>
                  Read Research Paper →
                </Link>
              </div>

              <div className={`${styles.briefingCard} zavi-card`}>
                <span className={styles.briefingCategory}>Infrastructure</span>
                <h3 className={styles.briefingTitle}>
                  The Sovereign AI Moat and Infrastructure Real Estate
                </h3>
                <p className={styles.briefingDesc}>
                  Deep dive into specialized GPU data center clusters, power allocation mandates, and sovereign compute policies shaping institutional flows.
                </p>
                <Link href="/journal/ai-transition" className={styles.briefingLink}>
                  Read Research Paper →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
