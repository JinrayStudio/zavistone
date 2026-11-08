'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function EcosystemPage() {
  const { t } = useLanguage();

  const pillars = [
    {
      id: 'searfit',
      num: '01',
      name: 'SEARFIT',
      tagline: 'Digital Media & Lifestyle Platform',
      badge: 'Media & Consumer Tech',
      desc: 'Searfit is our flagship consumer media platform, pioneering human performance, fitness tech, and lifestyle intelligence. Operating at the intersection of computer vision, wellness data, and premium editorial curation, Searfit scales practical human intelligence to hundreds of thousands of digital citizens.',
      capabilities: [
        'AI & Computer Vision Movement Analysis',
        'High-Traffic Lifestyle Content Curation',
        'Direct-to-Consumer Digital Experiences',
        'Cultural Community Incubation',
      ],
      linkText: 'Explore Searfit Initiatives',
      linkHref: '/ventures#searfit',
    },
    {
      id: 'jinray-studio',
      num: '02',
      name: 'JINRAY STUDIO',
      tagline: 'Creative Studio & Brand Experience Architecture',
      badge: 'Brand Architecture & IP',
      desc: 'Jinray Studio serves as the creative nerve center of the Zavistone ecosystem. We conceptualize, design, and direct high-fidelity brand identities, digital interfaces, and cultural IP. Treating software and media as architectural monuments, the studio translates abstract ideas into iconic visual and tactile experiences.',
      capabilities: [
        'Architectural Brand Direction & Identity',
        'High-Fidelity Digital Experience Engineering',
        'Visual IP & Cultural Asset Development',
        'Full-Stack Design Systems & Creative Code',
      ],
      linkText: 'Explore Studio Portfolio',
      linkHref: '/ventures#jinray-studio',
    },
    {
      id: 'intelligence',
      num: '03',
      name: 'ZAVISTONE INTELLIGENCE',
      tagline: 'AI Research & Compute Economics',
      badge: 'Frontier AI & Radar',
      desc: 'Zavistone Intelligence is our research and data discovery engine. By monitoring thousands of global data points across regulatory agencies, macroeconomic flows, and compute infrastructure, our proprietary Signal Engine discovers non-obvious structural dislocations and formulates the Intelligence Standard for sovereign capital.',
      capabilities: [
        'Autonomous Multi-Source Signal Engine V1',
        '100-Point Opportunity & Impact Scoring',
        'Compute Reserve Asset Class Research',
        'Executive Whitepapers & Strategic Briefings',
      ],
      linkText: 'Access Signal Radar',
      linkHref: '/intelligence',
    },
    {
      id: 'digital-ventures',
      num: '04',
      name: 'DIGITAL VENTURES',
      tagline: 'Enterprise Rails & Scalable Infrastructure',
      badge: 'Enterprise SaaS & Protocols',
      desc: 'Digital Ventures architects mission-critical software protocols and enterprise compliance rails. From VASO Infrastructure—delivering immutable blockchain-backed verification for corporate audit trails—to proprietary algorithmic engines, we build scalable software designed to endure generational market shifts.',
      capabilities: [
        'VASO Enterprise Evidence Verification',
        'Cryptographic Audit & Compliance Trails',
        'Institutional API & Data Infrastructure',
        'Sovereign Digital Asset Protocols',
      ],
      linkText: 'Explore Digital Ventures',
      linkHref: '/ventures#vaso',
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
              <span className="zavi-eyebrow">{t.ecosystem.eyebrow}</span>
              <h1 className={styles.heroTitle}>{t.ecosystem.title}</h1>
              <p className={styles.heroSubtitle}>{t.ecosystem.subtitle}</p>
            </div>
          </div>
        </section>

        {/* ================================================
            SYNERGIES MATRIX
            ================================================ */}
        <section className={styles.synergySection}>
          <div className="zavi-container">
            <div className={styles.synergyBox}>
              <div className={styles.synergyHeader}>
                <span className="zavi-eyebrow">The Flywheel Effect</span>
                <h2 className={styles.synergyTitle}>{t.ecosystem.synergyTitle}</h2>
                <p className={styles.synergyDesc}>{t.ecosystem.synergyDesc}</p>
              </div>

              <div className={styles.synergyDiagram}>
                <div className={styles.diagramNode}>
                  <span className={styles.nodeLabel}>01. RESEARCH</span>
                  <span className={styles.nodeName}>Intelligence</span>
                  <p className={styles.nodeRole}>Identifies high-signal structural shifts</p>
                </div>
                <div className={styles.diagramArrow}>➔</div>
                <div className={styles.diagramNode}>
                  <span className={styles.nodeLabel}>02. DESIGN</span>
                  <span className={styles.nodeName}>Jinray Studio</span>
                  <p className={styles.nodeRole}>Architects iconic IP and brand interfaces</p>
                </div>
                <div className={styles.diagramArrow}>➔</div>
                <div className={styles.diagramNode}>
                  <span className={styles.nodeLabel}>03. AUDIENCE</span>
                  <span className={styles.nodeName}>Searfit Media</span>
                  <p className={styles.nodeRole}>Engages global consumer mindshare</p>
                </div>
                <div className={styles.diagramArrow}>➔</div>
                <div className={styles.diagramNode}>
                  <span className={styles.nodeLabel}>04. PROTOCOL</span>
                  <span className={styles.nodeName}>Digital Ventures</span>
                  <p className={styles.nodeRole}>Hardens value into enterprise code</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            DETAILED PILLARS LIST
            ================================================ */}
        <section className={styles.pillarsDetailSection}>
          <div className="zavi-container">
            <div className={styles.pillarsList}>
              {pillars.map((pillar) => (
                <div key={pillar.id} id={pillar.id} className={`${styles.pillarDetailCard} zavi-card`}>
                  <div className={styles.pillarTopRow}>
                    <div className={styles.pillarMeta}>
                      <span className={styles.pillarNumber}>{pillar.num}</span>
                      <span className={styles.pillarBadge}>{pillar.badge}</span>
                    </div>
                    <span className={styles.pillarTagline}>{pillar.tagline}</span>
                  </div>

                  <h2 className={styles.pillarName}>{pillar.name}</h2>
                  <p className={styles.pillarDescription}>{pillar.desc}</p>

                  <div className={styles.capabilitiesContainer}>
                    <h3 className={styles.capabilitiesTitle}>Core Strategic Capabilities</h3>
                    <ul className={styles.capabilitiesList}>
                      {pillar.capabilities.map((cap, i) => (
                        <li key={i}>
                          <span className={styles.capDot}>◈</span> {cap}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.pillarFooter}>
                    <Link href={pillar.linkHref} className="zavi-btn-secondary">
                      {pillar.linkText} <span>→</span>
                    </Link>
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
              <h2 className={styles.ctaTitle}>Partner with the Ecosystem</h2>
              <p className={styles.ctaDesc}>
                Explore joint ventures, enterprise infrastructure licensing, or content syndication with any division of Zavistone.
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
