'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { PostMeta } from '@/lib/posts';
import styles from './page.module.css';

export default function JournalClient({ initialPosts }: { initialPosts: PostMeta[] }) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(initialPosts.map((p) => p.category).filter(Boolean)))];

  const filteredPosts = initialPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.author && post.author.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={styles.container}>
      {/* Search & Category Filter Bar */}
      <div className={styles.filterSection}>
        <div className={styles.searchBox}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8" strokeWidth="1.5"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="1.5"></line>
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.journal.searchPlaceholder}
            className={styles.searchInput}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className={styles.clearSearchBtn}>
              ✕
            </button>
          )}
        </div>

        <div className={styles.categoryTabs}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`${styles.catTab} ${selectedCategory === cat ? styles.catTabActive : ''}`}
            >
              {cat === 'All' ? t.journal.allCategories : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Publications Grid */}
      <div className={styles.postsGrid}>
        {filteredPosts.length === 0 ? (
          <div className={styles.noPosts}>
            <p>No research reports match your criteria.</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article key={post.slug} className={`${styles.postCard} zavi-card`}>
              <div className={styles.postCardHeader}>
                <span className={styles.postCategory}>{post.category}</span>
                <span className={styles.postDate}>
                  {new Date(post.published_at || post.date || '2026-01-01').toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <h2 className={styles.postTitle}>
                <Link href={`/journal/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p className={styles.postSummary}>{post.summary}</p>

              <div className={styles.postCardFooter}>
                <span className={styles.authorTag}>By {post.author}</span>
                <Link href={`/journal/${post.slug}`} className={styles.readMoreLink}>
                  {t.common.readMore} <span>→</span>
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
