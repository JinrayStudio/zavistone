'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function VenturesPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const venturesList = [
    {
      id: 'searfit',
      name: 'Searfit Platform',
      category: 'Digital Media',
      categoryKey: 'media',
      status: t.common.statusActive,
      year: '2023 - Present',
      lead: 'JINRAY',
      desc: 'Next-generation digital media and wellness intelligence platform. Combines computer vision movement tracking with high-engagement lifestyle publishing, scaling human performance intelligence globally.',
      tags: ['Digital Media', 'Computer Vision', 'Consumer AI', 'Lifestyle Tech'],
      thesisLink: '/journal/searfit-platform',
      thesisText: 'Read Venture Thesis',
    },
    {
      id: 'vaso',
      name: 'VASO Infrastructure',
      category: 'Infrastructure',
      categoryKey: 'infra',
      status: t.common.statusActive,
      year: '2024 - Present',
      lead: 'Zavistone Ventures',
      desc: 'Enterprise evidence management and automated audit verification platform. Provides immutable cryptographic authenticity proofs and regulatory compliance rails for institutional digital asset custodians.',
      tags: ['Enterprise SaaS', 'Audit Verification', 'Compliance', 'Cryptography'],
      thesisLink: '/journal/vaso-infrastructure',
      thesisText: 'Read Architecture Whitepaper',
    },
    {
      id: 'jinray-studio',
      name: 'Jinray Studio Initiatives',
      category: 'Creative Studio',
      categoryKey: 'creative',
      status: t.common.statusActive,
      year: '2024 - Present',
      lead: 'JINRAY',
      desc: 'Architectural brand incubation, high-fidelity UI design systems, and digital cultural IP engineering. Creating enduring visual identity and software aesthetics across all studio divisions.',
      tags: ['Brand Direction', 'Experience Design', 'Creative Code', 'Cultural IP'],
      thesisLink: '/ecosystem#jinray-studio',
      thesisText: 'Explore Studio Direction',
    },
    {
      id: 'intelligence-standard',
      name: 'Intelligence Standard Framework',
      category: 'AI & Research',
      categoryKey: 'ai',
      status: t.common.statusResearch,
      year: '2026',
      lead: 'Zavistone Intelligence',
      desc: 'Groundbreaking macroeconomic and infrastructural research defining aggregate AI compute (FLOPs) and specialized GPU clusters as sovereign reserve capital assets.',
      tags: ['Frontier AI', 'Macro Economics', 'Compute Reserve', 'Whitepaper'],
      thesisLink: '/journal/intelligence-standard-2026',
      thesisText: 'Read Research Paper',
    },
    {
      id: 'quantum-edge',
      name: 'QuantumEdge Engine',
      category: 'Infrastructure',
      categoryKey: 'infra',
      status: t.common.statusInDev,
      year: '2025 - 2026',
      lead: 'Digital Ventures',
      desc: 'High-throughput algorithmic routing engine designed for institutional liquidity fragmentation and sub-millisecond cryptographic transaction validation.',
      tags: ['FinTech', 'Execution Rails', 'Algorithmic Systems'],
      thesisLink: '/contact',
      thesisText: 'Inquire on Partnership',
    },
    {
      id: 'neura-bridge',
      name: 'NeuraBridge Research',
      category: 'AI & Research',
      categoryKey: 'ai',
      status: t.common.statusResearch,
      year: '2025 - Present',
      lead: 'Zavistone Intelligence',
      desc: 'Exploratory research laboratory examining non-invasive neural telemetry and cognitive signal processing for deep focus and executive decision support.',
      tags: ['Neurotech', 'Exploratory Research', 'Cognitive Signals'],
      thesisLink: '/contact',
      thesisText: 'Inquire on Research',
    },
  ];

  const filteredVentures = activeFilter === 'all'
    ? venturesList
    : venturesList.filter((v) => v.categoryKey === activeFilter);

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
              <span className="zavi-eyebrow">{t.ventures.eyebrow}</span>
              <h1 className={styles.heroTitle}>{t.ventures.title}</h1>
              <p className={styles.heroSubtitle}>{t.ventures.subtitle}</p>
            </div>
          </div>
        </section>

        {/* ================================================
            FILTER TABS
            ================================================ */}
        <section className={styles.filtersSection}>
          <div className="zavi-container">
            <div className={styles.filterTabs}>
              <button
                onClick={() => setActiveFilter('all')}
                className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.filterBtnActive : ''}`}
              >
                {t.ventures.filterAll}
              </button>
              <button
                onClick={() => setActiveFilter('media')}
                className={`${styles.filterBtn} ${activeFilter === 'media' ? styles.filterBtnActive : ''}`}
              >
                {t.ventures.filterMedia}
              </button>
              <button
                onClick={() => setActiveFilter('infra')}
                className={`${styles.filterBtn} ${activeFilter === 'infra' ? styles.filterBtnActive : ''}`}
              >
                {t.ventures.filterInfra}
              </button>
              <button
                onClick={() => setActiveFilter('ai')}
                className={`${styles.filterBtn} ${activeFilter === 'ai' ? styles.filterBtnActive : ''}`}
              >
                {t.ventures.filterAI}
              </button>
              <button
                onClick={() => setActiveFilter('creative')}
                className={`${styles.filterBtn} ${activeFilter === 'creative' ? styles.filterBtnActive : ''}`}
              >
                {t.ventures.filterCreative}
              </button>
            </div>
          </div>
        </section>

        {/* ================================================
            VENTURES GRID
            ================================================ */}
        <section className={styles.venturesSection}>
          <div className="zavi-container">
            <div className={styles.venturesGrid}>
              {filteredVentures.map((venture) => (
                <div key={venture.id} id={venture.id} className={`${styles.ventureCard} zavi-card`}>
                  <div className={styles.cardHeader}>
                    <div className={styles.categoryMeta}>
                      <span className={styles.categoryName}>{venture.category}</span>
                      <span className={styles.leadTag}>Lead: {venture.lead}</span>
                    </div>
                    <span className={`${styles.statusBadge} ${venture.status === t.common.statusActive ? styles.statusActive : styles.statusDev}`}>
                      {venture.status}
                    </span>
                  </div>

                  <h2 className={styles.ventureName}>{venture.name}</h2>
                  <p className={styles.ventureDesc}>{venture.desc}</p>

                  <div className={styles.tagsRow}>
                    {venture.tags.map((tag, idx) => (
                      <span key={idx} className={styles.tagPill}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.cardFooter}>
                    <Link href={venture.thesisLink} className={styles.thesisLink}>
                      {venture.thesisText} <span>→</span>
                    </Link>
                    <span className={styles.yearTag}>{venture.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            CTA BANNER
            ================================================ */}
        <section className={styles.ctaSection}>
          <div className="zavi-container-narrow">
            <div className={styles.ctaBox}>
              <h2 className={styles.ctaTitle}>Build with Zavistone Ventures</h2>
              <p className={styles.ctaDesc}>
                We partner with select technical founders, venture studios, and capital allocators looking to scale sovereign digital assets.
              </p>
              <Link href="/contact" className="zavi-btn-primary">
                {t.home.contactBtn} <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
