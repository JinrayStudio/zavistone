'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setIsMobileMenuOpen(false);
  }

  const navItems = [
    { href: '/about', label: t.nav.about },
    { href: '/ecosystem', label: t.nav.ecosystem },
    { href: '/ventures', label: t.nav.ventures },
    { href: '/intelligence', label: t.nav.intelligence },
    { href: '/journal', label: t.nav.journal },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Typographic Logo */}
        <Link href="/" className={styles.logo} aria-label="Zavistone Home">
          <span className={styles.logoText}>
            ZAVISTONE<span className={styles.goldDot}>.</span>
          </span>
          <span className={styles.studioBadge}>STUDIO</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Language Switcher & Contact Trigger */}
        <div className={styles.actions}>
          {/* Language Switcher */}
          <div className={styles.langSwitch} role="group" aria-label="Language Selector">
            <button
              onClick={() => setLang('en')}
              className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <span className={styles.langDivider}>/</span>
            <button
              onClick={() => setLang('ko')}
              className={`${styles.langBtn} ${lang === 'ko' ? styles.langBtnActive : ''}`}
              aria-pressed={lang === 'ko'}
            >
              KO
            </button>
          </div>

          <Link href="/contact" className={styles.contactBtn}>
            {t.nav.contact}
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            className={`${styles.menuBtn} ${isMobileMenuOpen ? styles.menuBtnActive : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`${styles.mobileDrawer} ${isMobileMenuOpen ? styles.mobileDrawerOpen : ''}`}>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.mobileDrawerFooter}>
          <div className={styles.mobileLangRow}>
            <span className={styles.mobileLangLabel}>Language</span>
            <div className={styles.langSwitch}>
              <button
                onClick={() => setLang('en')}
                className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
              >
                ENGLISH
              </button>
              <span className={styles.langDivider}>|</span>
              <button
                onClick={() => setLang('ko')}
                className={`${styles.langBtn} ${lang === 'ko' ? styles.langBtnActive : ''}`}
              >
                한국어
              </button>
            </div>
          </div>
          <p className={styles.mobileTagline}>{t.common.tagline}</p>
        </div>
      </div>
    </header>
  );
}
