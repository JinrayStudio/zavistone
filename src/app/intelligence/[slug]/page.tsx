import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { getArticleBySlug, getArticles, getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function IntelligenceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, article, allArticles] = await Promise.all([
    getSiteSettings(),
    getArticleBySlug(slug),
    getArticles('intelligence', false),
  ]);

  if (!article) {
    notFound();
  }

  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1, padding: '4.5rem 0' }}>
        <article className="zavi-container" style={{ maxWidth: '860px' }}>
          <Link href="/intelligence/" style={{ color: 'var(--zavi-gold)', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← Back to Intelligence
          </Link>

          <header style={{ margin: '1.5rem 0 2.5rem', borderBottom: '1px solid var(--zavi-border-subtle)', paddingBottom: '2rem' }}>
            <span className="zavi-eyebrow">{article.category} · {article.verification_status}</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0.75rem 0 1rem' }}>
              {article.title_en}
            </h1>
            {article.summary_en && (
              <p style={{ fontSize: '1.1rem', color: 'var(--zavi-warm-gray)', marginBottom: '1.25rem' }}>
                {article.summary_en}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--zavi-warm-gray)' }}>
              <span>Author: {article.author}</span>
              <span>Published: {article.published_at?.slice(0, 10)}</span>
              {article.source_name && <span>Source: {article.source_name}</span>}
            </div>
          </header>

          <div
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.85,
              color: 'var(--zavi-ivory)',
              whiteSpace: 'pre-line',
            }}
          >
            {article.body_en}
          </div>

          <AdSlot adsense={settings.adsense} placementId="ad-intel-article" />

          {related.length > 0 && (
            <section style={{ marginTop: '4rem', paddingTop: '2.5rem', borderTop: '1px solid var(--zavi-border-subtle)' }}>
              <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                Related Intelligence
              </h2>
              <div className="bento-grid">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/intelligence/${r.slug}/`}
                    className="zavi-card bento-span-medium"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <span className="zavi-eyebrow">{r.category}</span>
                    <div style={{ fontWeight: 600, marginTop: '0.4rem' }}>{r.title_en}</div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
