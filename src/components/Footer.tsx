'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Footer.module.css';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className="zavi-container">
        <div className={styles.grid}>
          <div>
            <h2 className={styles.brandName}>ZAVISTONE</h2>
            <div className={styles.positioning}>Global Opportunity Intelligence</div>
            <p className={styles.mission}>
              {lang === 'ko'
                ? '글로벌 시장의 새로운 기회를 발견하고, 실제 사업 가능성을 검증하며, 사람과 자원을 연결하여 아이디어를 현실적인 비즈니스로 발전시킵니다.'
                : 'We explore emerging markets, validate business opportunities, and connect people and resources to turn ideas into action.'}
            </p>
            <p style={{ fontSize: '0.78rem', marginTop: '0.85rem', color: 'var(--zavi-gold)' }}>
              Discover Opportunities. Build Without Borders.
            </p>
          </div>

          <div>
            <h3 className={styles.colTitle}>{lang === 'ko' ? '플랫폼' : 'Platform'}</h3>
            <ul className={styles.linkList}>
              <li><Link href="/opportunity/" className={styles.link}>Opportunity</Link></li>
              <li><Link href="/intelligence/" className={styles.link}>Intelligence</Link></li>
              <li><Link href="/without-borders/" className={styles.link}>Without Borders</Link></li>
              <li><Link href="/ventures/" className={styles.link}>Ventures</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{lang === 'ko' ? '서비스' : 'Services'}</h3>
            <ul className={styles.linkList}>
              <li><Link href="/opportunity/scan/" className={styles.link}>Opportunity Scan</Link></li>
              <li><Link href="/opportunity/validation/" className={styles.link}>Validation Sprint</Link></li>
              <li><Link href="/opportunity/connect/" className={styles.link}>Strategic Connection</Link></li>
              <li><Link href="/contact/" className={styles.link}>{lang === 'ko' ? '문의하기' : 'Contact'}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.colTitle}>{lang === 'ko' ? '기업 정보' : 'Company'}</h3>
            <ul className={styles.linkList}>
              <li><Link href="/about/" className={styles.link}>{lang === 'ko' ? '소개' : 'About ZAVISTONE'}</Link></li>
              <li><Link href="/admin/" className={styles.link}>Control Center</Link></li>
              <li><Link href="/rss.xml" className={styles.link}>RSS Feed</Link></li>
              <li><Link href="/sitemap.xml" className={styles.link}>Sitemap</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div>
            © {new Date().getFullYear()} ZAVISTONE. Founded by JINRAY. All rights reserved.
          </div>
          <div className={styles.legalLinks}>
            <Link href="/privacy/" className={styles.link}>{lang === 'ko' ? '개인정보처리방침' : 'Privacy Policy'}</Link>
            <Link href="/terms/" className={styles.link}>{lang === 'ko' ? '이용약관' : 'Terms of Service'}</Link>
            <Link href="/cookies/" className={styles.link}>{lang === 'ko' ? '쿠키 정책' : 'Cookie Policy'}</Link>
            <Link href="/disclaimer/" className={styles.link}>{lang === 'ko' ? '면책고지' : 'Disclaimer'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
