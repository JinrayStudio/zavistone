'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function Home() {
  const { t } = useLanguage();

  const ecosystemPillars = [
    {
      id: 'searfit',
      name: t.home.pillar1Name,
      category: t.home.pillar1Cat,
      desc: t.home.pillar1Desc,
      href: '/ecosystem#searfit',
      badge: 'B2C / Media',
      accent: 'gold',
    },
    {
      id: 'jinray-studio',
      name: t.home.pillar2Name,
      category: t.home.pillar2Cat,
      desc: t.home.pillar2Desc,
      href: '/ecosystem#jinray-studio',
      badge: 'Design IP',
      accent: 'ivory',
    },
    {
      id: 'intelligence',
      name: t.home.pillar3Name,
      category: t.home.pillar3Cat,
      desc: t.home.pillar3Desc,
      href: '/intelligence',
      badge: 'AI & Compute',
      accent: 'gold',
    },
    {
      id: 'digital-ventures',
      name: t.home.pillar4Name,
      category: t.home.pillar4Cat,
      desc: t.home.pillar4Desc,
      href: '/ventures',
      badge: 'Infrastructure',
      accent: 'crimson',
    },
  ];

  const featuredVentures = [
    {
      name: 'Searfit Platform',
      category: 'Digital Media & Lifestyle',
      status: t.common.statusActive,
      desc: 'High-traffic lifestyle media and computer vision fitness intelligence curation led by Jinray.',
      href: '/ventures#searfit',
    },
    {
      name: 'VASO Infrastructure',
      category: 'Enterprise Compliance',
      status: t.common.statusActive,
      desc: 'AI safety protocols, blockchain-backed authenticity proofs, and immutable regulatory evidence rails.',
      href: '/ventures#vaso',
    },
    {
      name: 'Intelligence Standard',
      category: 'Frontier Compute Economics',
      status: t.common.statusResearch,
      desc: 'Framework establishing high-performance GPU clusters and aggregate FLOPs capacity as sovereign capital assets.',
      href: '/journal/intelligence-standard-2026',
    },
  ];

  return (
    <div className={styles.wrapper}>
      <Header />

      <main className={styles.main}>
        {/* ================================================
            HERO SECTION
            ================================================ */}
        <section className={styles.heroSection}>
          <div className={styles.heroAmbientGlow}></div>
          <div className="zavi-container">
            <div className={styles.heroContent}>
              <span className="zavi-eyebrow">{t.home.heroEyebrow}</span>
              <h1 className={styles.heroTitle}>{t.home.heroTitle}</h1>
              <p className={styles.heroTagline}>{t.home.heroTagline}</p>
              <p className={styles.heroDescription}>{t.home.heroDesc}</p>

              <div className={styles.heroCtaGroup}>
                <Link href="/ecosystem" className="zavi-btn-primary">
                  {t.home.heroCtaPrimary} <span>→</span>
                </Link>
                <Link href="#manifesto" className="zavi-btn-secondary">
                  {t.home.heroCtaSecondary}
                </Link>
              </div>
            </div>
          </div>

          {/* Architectural Background Grid Accents */}
          <div className={styles.heroGridLines}>
            <div className={styles.gridLine}></div>
            <div className={styles.gridLine}></div>
            <div className={styles.gridLine}></div>
          </div>
        </section>

        {/* ================================================
            MANIFESTO / FIRST PRINCIPLES SECTION
            ================================================ */}
        <section id="manifesto" className={styles.manifestoSection}>
          <div className="zavi-container-narrow">
            <div className={styles.manifestoBox}>
              <span className="zavi-eyebrow">{t.home.manifestoEyebrow}</span>
              <h2 className={styles.manifestoTitle}>{t.home.manifestoTitle}</h2>
              <blockquote className={styles.manifestoQuote}>
                {t.home.manifestoQuote}
              </blockquote>
              <div className={styles.manifestoSignoff}>
                <span className={styles.signoffName}>{t.home.manifestoAuthor}</span>
                <span className={styles.signoffRole}>{t.home.manifestoRole}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            THE 4 PILLARS ECOSYSTEM
            ================================================ */}
        <section className={styles.ecosystemSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeader}>
              <span className="zavi-eyebrow">{t.home.ecosystemEyebrow}</span>
              <h2 className={styles.sectionTitle}>{t.home.ecosystemTitle}</h2>
              <p className={styles.sectionSubtitle}>{t.home.ecosystemSubtitle}</p>
            </div>

            <div className={styles.pillarsGrid}>
              {ecosystemPillars.map((pillar, idx) => (
                <Link
                  key={pillar.id}
                  href={pillar.href}
                  className={`${styles.pillarCard} zavi-card`}
                >
                  <div className={styles.pillarCardHeader}>
                    <span className={styles.pillarNumber}>0{idx + 1}</span>
                    <span className={styles.pillarBadge}>{pillar.badge}</span>
                  </div>
                  <span className={styles.pillarCategory}>{pillar.category}</span>
                  <h3 className={styles.pillarName}>{pillar.name}</h3>
                  <p className={styles.pillarDesc}>{pillar.desc}</p>
                  <span className={styles.pillarArrow}>Explore Division →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            FEATURED VENTURES
            ================================================ */}
        <section className={styles.venturesSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className="zavi-eyebrow">{t.home.venturesEyebrow}</span>
                <h2 className={styles.sectionTitle}>{t.home.venturesTitle}</h2>
                <p className={styles.sectionSubtitle}>{t.home.venturesSubtitle}</p>
              </div>
              <Link href="/ventures" className="zavi-btn-secondary">
                {t.common.viewAll} →
              </Link>
            </div>

            <div className={styles.venturesGrid}>
              {featuredVentures.map((venture) => (
                <div key={venture.name} className={`${styles.ventureCard} zavi-card`}>
                  <div className={styles.ventureCardTop}>
                    <span className={styles.ventureCategory}>{venture.category}</span>
                    <span className={styles.ventureStatus}>{venture.status}</span>
                  </div>
                  <h3 className={styles.ventureName}>{venture.name}</h3>
                  <p className={styles.ventureDesc}>{venture.desc}</p>
                  <Link href={venture.href} className={styles.ventureLink}>
                    {t.common.viewProject} <span>→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            SIGNAL RADAR TEASER
            ================================================ */}
        <section className={styles.radarTeaserSection}>
          <div className="zavi-container">
            <div className={styles.radarBanner}>
              <div className={styles.radarContent}>
                <span className="zavi-eyebrow">{t.home.radarEyebrow}</span>
                <h2 className={styles.radarTitle}>{t.home.radarTitle}</h2>
                <p className={styles.radarSubtitle}>{t.home.radarSubtitle}</p>
                <Link href="/intelligence" className="zavi-btn-primary">
                  {t.home.radarCta} <span>↗</span>
                </Link>
              </div>
              <div className={styles.radarMetrics}>
                <div className={styles.radarStat}>
                  <span className={styles.statNumber}>10+</span>
                  <span className={styles.statLabel}>Primary Sources</span>
                </div>
                <div className={styles.radarStat}>
                  <span className={styles.statNumber}>100 PTS</span>
                  <span className={styles.statLabel}>Opportunity Scoring</span>
                </div>
                <div className={styles.radarStat}>
                  <span className={styles.statNumber}>24/7</span>
                  <span className={styles.statLabel}>Autonomous Scan</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            CALL TO ACTION SECTION
            ================================================ */}
        <section className={styles.ctaSection}>
          <div className="zavi-container-narrow">
            <div className={styles.ctaBox}>
              <span className="zavi-eyebrow">{t.home.contactEyebrow}</span>
              <h2 className={styles.ctaTitle}>{t.home.contactTitle}</h2>
              <p className={styles.ctaDesc}>{t.home.contactDesc}</p>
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
