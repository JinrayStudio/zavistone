'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Footer.module.css';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Top Grid */}
        <div className={styles.topGrid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo} aria-label="Zavistone Home">
              <span className={styles.logoText}>
                ZAVISTONE<span className={styles.goldDot}>.</span>
              </span>
            </Link>
            <p className={styles.brandTagline}>{t.home.heroTitle}</p>
            <p className={styles.brandSub}>{t.common.tagline}</p>
            <div className={styles.founderAttribution}>
              <span className={styles.founderLabel}>{t.common.founder}</span>
              <span className={styles.founderName}>JINRAY</span>
            </div>
          </div>

          {/* Ecosystem Column */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>Ecosystem</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/ecosystem#searfit">SEARFIT</Link>
              </li>
              <li>
                <Link href="/ecosystem#jinray-studio">JINRAY STUDIO</Link>
              </li>
              <li>
                <Link href="/ecosystem#intelligence">ZAVISTONE INTELLIGENCE</Link>
              </li>
              <li>
                <Link href="/ecosystem#digital-ventures">DIGITAL VENTURES</Link>
              </li>
            </ul>
          </div>

          {/* Studio Column */}
          <div className={styles.navCol}>
            <h4 className={styles.colTitle}>Studio</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about">{t.nav.about}</Link>
              </li>
              <li>
                <Link href="/ventures">{t.nav.ventures}</Link>
              </li>
              <li>
                <Link href="/intelligence">{t.nav.intelligence}</Link>
              </li>
              <li>
                <Link href="/journal">{t.nav.journal}</Link>
              </li>
              <li>
                <Link href="/contact">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Direct Inquiry Column */}
          <div className={styles.inquiryCol}>
            <h4 className={styles.colTitle}>Direct Inquiry</h4>
            <p className={styles.inquiryText}>
              For strategic syndication, studio advisory, or institutional access:
            </p>
            <a href="mailto:contact@zavistone.com" className={styles.emailLink}>
              contact@zavistone.com
            </a>
            <div className={styles.locationTag}>
              <span className={styles.locDot}></span> Seoul • Global Digital Network
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.legalInfo}>
            <span>© {currentYear} ZAVISTONE. {t.common.copyright}</span>
            <span className={styles.legalDot}>•</span>
            <span>Digital Venture Studio</span>
          </div>

          <div className={styles.footerNote}>
            <span>Architected with First Principles</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
