'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { MenuItemConfig } from '@/lib/types/platform';
import styles from './Header.module.css';

interface SearchResultItem {
  type: string;
  title_en: string;
  title_ko: string;
  summary_en: string;
  summary_ko: string;
  href: string;
}

const DEFAULT_MENUS: MenuItemConfig[] = [
  { id: 'm-home', label_en: 'HOME', label_ko: '홈', href: '/', visible: true, sort_order: 1 },
  { id: 'm-opp', label_en: 'OPPORTUNITY', label_ko: '기회 발굴', href: '/opportunity/', visible: true, sort_order: 2 },
  { id: 'm-intel', label_en: 'INTELLIGENCE', label_ko: '인텔리전스', href: '/intelligence/', visible: true, sort_order: 3 },
  { id: 'm-wb', label_en: 'WITHOUT BORDERS', label_ko: '노마드', href: '/without-borders/', visible: true, sort_order: 4 },
  { id: 'm-ventures', label_en: 'VENTURES', label_ko: '벤처스', href: '/ventures/', visible: true, sort_order: 5 },
  { id: 'm-about', label_en: 'ABOUT', label_ko: '소개', href: '/about/', visible: true, sort_order: 6 },
  { id: 'm-contact', label_en: 'CONTACT', label_ko: '문의', href: '/contact/', visible: true, sort_order: 7 },
];

export default function Header({ menus }: { menus?: MenuItemConfig[] }) {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [searching, setSearching] = useState(false);

  const navItems = (menus && menus.length > 0 ? menus : DEFAULT_MENUS)
    .filter((m) => m.visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  useEffect(() => {
    if (!searchOpen) return;
    if (query.trim().length < 2) {
      queueMicrotask(() => setResults([]));
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.results || []);
        }
      } finally {
        setSearching(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo} aria-label="ZAVISTONE Home">
            <svg className={styles.logoMark} viewBox="0 0 60 70" fill="none" aria-hidden="true">
              <path d="M30 3L55 18V52L30 67L5 52V18L30 3Z" fill="#17191D" stroke="#B9A77B" strokeWidth="1.6" />
              <path d="M30 14L46 24V46L30 56L14 46V24L30 14Z" fill="#B9A77B" fillOpacity="0.16" stroke="#B9A77B" strokeWidth="0.9" />
              <path d="M22 25H38L22 45H38" stroke="#F5F2EA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className={styles.logoTitle}>
              <span className={styles.logoText}>ZAVISTONE</span>
              <span className={styles.logoSub}>Global Opportunity Intelligence</span>
            </div>
          </Link>

          <nav className={styles.nav} aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href.replace(/\/$/, ''));
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                >
                  {lang === 'ko' ? item.label_ko : item.label_en}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => setSearchOpen(true)}
              aria-label={lang === 'ko' ? '전체 검색' : 'Global Search'}
            >
              <span>⌕</span>
              <span>{lang === 'ko' ? '검색' : 'Search'}</span>
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              onClick={toggleLang}
              aria-label="Switch Language"
            >
              {lang === 'ko' ? 'EN' : 'KO'}
            </button>

            <Link href="/admin/" className={styles.iconBtn}>
              Admin
            </Link>

            <button
              type="button"
              className={styles.mobileToggle}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <div className={`${styles.mobileDrawer} ${mobileOpen ? styles.mobileDrawerOpen : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={styles.navLink}
              onClick={() => setMobileOpen(false)}
            >
              {lang === 'ko' ? item.label_ko : item.label_en}
            </Link>
          ))}
        </div>
      </header>

      {searchOpen && (
        <div
          className={styles.searchOverlay}
          role="dialog"
          aria-modal="true"
          aria-label="Global Search"
          onClick={() => setSearchOpen(false)}
        >
          <div className={styles.searchModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.searchInputWrap}>
              <input
                type="search"
                autoFocus
                className={styles.searchInput}
                placeholder={
                  lang === 'ko'
                    ? '기회, 인텔리전스, 벤처, 서비스 검색...'
                    : 'Search opportunities, intelligence, ventures, services...'
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="button" className={styles.iconBtn} onClick={() => setSearchOpen(false)}>
                {lang === 'ko' ? '닫기' : 'Close'}
              </button>
            </div>

            <div className={styles.searchResults}>
              {searching && (
                <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.85rem' }}>
                  {lang === 'ko' ? '검색 중...' : 'Searching...'}
                </p>
              )}
              {!searching && query.trim().length >= 2 && results.length === 0 && (
                <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.85rem' }}>
                  {lang === 'ko' ? '일치하는 결과가 없습니다.' : 'No matching results found.'}
                </p>
              )}
              {results.map((r, idx) => (
                <Link
                  key={`${r.href}-${idx}`}
                  href={r.href}
                  className={styles.searchResultItem}
                  onClick={() => setSearchOpen(false)}
                >
                  <div style={{ fontSize: '0.7rem', color: 'var(--zavi-gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {r.type}
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>
                    {lang === 'ko' ? r.title_ko : r.title_en}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--zavi-warm-gray)', marginTop: '0.2rem' }}>
                    {(lang === 'ko' ? r.summary_ko : r.summary_en).slice(0, 120)}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
