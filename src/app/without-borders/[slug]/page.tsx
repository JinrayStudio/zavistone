import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { getArticleBySlug, getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function WithoutBordersDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, article] = await Promise.all([
    getSiteSettings(),
    getArticleBySlug(slug),
  ]);

  if (!article) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1, padding: '4.5rem 0' }}>
        <article className="zavi-container" style={{ maxWidth: '840px' }}>
          <Link href="/without-borders/" style={{ color: 'var(--zavi-gold)', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← Back to Without Borders
          </Link>
          <header style={{ margin: '1.5rem 0 2.5rem', borderBottom: '1px solid var(--zavi-border-subtle)', paddingBottom: '2rem' }}>
            <span className="zavi-eyebrow">{article.category}</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0.75rem 0 1rem' }}>
              {article.title_en}
            </h1>
            <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '1.08rem' }}>{article.summary_en}</p>
            <div style={{ fontSize: '0.8rem', color: 'var(--zavi-warm-gray)', marginTop: '1rem' }}>
              By {article.author} · {article.published_at?.slice(0, 10)}
            </div>
          </header>
          <div style={{ fontSize: '1.05rem', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
            {article.body_en}
          </div>
          <AdSlot adsense={settings.adsense} placementId="ad-wb-bottom" />
        </article>
      </main>
      <Footer />
    </div>
  );
}
