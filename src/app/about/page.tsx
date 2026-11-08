'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function AboutPage() {
  const { t } = useLanguage();

  const studioSteps = [
    {
      number: '01',
      title: t.about.modelStep1Title,
      desc: t.about.modelStep1Desc,
    },
    {
      number: '02',
      title: t.about.modelStep2Title,
      desc: t.about.modelStep2Desc,
    },
    {
      number: '03',
      title: t.about.modelStep3Title,
      desc: t.about.modelStep3Desc,
    },
    {
      number: '04',
      title: t.about.modelStep4Title,
      desc: t.about.modelStep4Desc,
    },
  ];

  const principles = [
    {
      title: t.about.p1Title,
      desc: t.about.p1Desc,
    },
    {
      title: t.about.p2Title,
      desc: t.about.p2Desc,
    },
    {
      title: t.about.p3Title,
      desc: t.about.p3Desc,
    },
  ];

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
              <span className="zavi-eyebrow">{t.about.eyebrow}</span>
              <h1 className={styles.heroTitle}>{t.about.title}</h1>
              <p className={styles.heroSubtitle}>{t.about.subtitle}</p>
            </div>
          </div>
        </section>

        {/* ================================================
            FOUNDER SPOTLIGHT SECTION
            ================================================ */}
        <section className={styles.founderSection}>
          <div className="zavi-container">
            <div className={styles.founderGrid}>
              <div className={styles.founderVisual}>
                <div className={styles.architecturalFrame}>
                  <div className={styles.monogram}>Z.</div>
                  <span className={styles.monogramLabel}>FOUNDER / CREATIVE DIRECTOR</span>
                  <span className={styles.monogramName}>JINRAY</span>
                </div>
              </div>

              <div className={styles.founderNarrative}>
                <span className="zavi-eyebrow">{t.about.founderSectionTitle}</span>
                <h2 className={styles.founderTitle}>
                  {t.about.founderName}
                </h2>
                <span className={styles.founderSubtitle}>{t.about.founderRole}</span>

                <div className={styles.bioTextGroup}>
                  <p>{t.about.founderBio1}</p>
                  <p>{t.about.founderBio2}</p>
                </div>

                <div className={styles.founderQuote}>
                  &ldquo;We do not merely invest in trends. We architect the fundamental software, cultural IP, and computational infrastructure that commands tomorrow&apos;s digital economy.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            THE STUDIO MODEL SECTION
            ================================================ */}
        <section className={styles.modelSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeader}>
              <span className="zavi-eyebrow">Operational Architecture</span>
              <h2 className={styles.sectionTitle}>{t.about.modelTitle}</h2>
              <p className={styles.sectionSubtitle}>{t.about.modelSubtitle}</p>
            </div>

            <div className={styles.stepsGrid}>
              {studioSteps.map((step) => (
                <div key={step.number} className={`${styles.stepCard} zavi-card`}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================
            CORE PRINCIPLES SECTION
            ================================================ */}
        <section className={styles.principlesSection}>
          <div className="zavi-container">
            <div className={styles.sectionHeader}>
              <span className="zavi-eyebrow">Philosophical Tenets</span>
              <h2 className={styles.sectionTitle}>{t.about.principlesTitle}</h2>
            </div>

            <div className={styles.principlesGrid}>
              {principles.map((principle, index) => (
                <div key={index} className={`${styles.principleCard} zavi-card`}>
                  <span className={styles.principleMarker}>◈</span>
                  <h3 className={styles.principleName}>{principle.title}</h3>
                  <p className={styles.principleDesc}>{principle.desc}</p>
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
              <h2 className={styles.ctaTitle}>Connect with the Studio</h2>
              <p className={styles.ctaDesc}>
                Whether exploring strategic syndication, creative collaboration, or institutional intelligence access, we invite your inquiry.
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
