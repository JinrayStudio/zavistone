import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdSlot from '@/components/AdSlot';
import { getArticles, getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function WithoutBordersPage() {
  const [settings, articles] = await Promise.all([
    getSiteSettings(),
    getArticles('without-borders', false),
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1 }}>
        <section style={{ padding: '5rem 0 3.5rem', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
          <div className="zavi-container">
            <span className="zavi-eyebrow">WORK ANYWHERE · GLOBAL LIVING · FIELD NOTES</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0 1rem' }}>
              Without Borders
            </h1>
            <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '720px', fontSize: '1.08rem' }}>
              Operating independent businesses, remote research desks, and cross-border ventures without geographic constraints.
            </p>
          </div>
        </section>

        <section style={{ padding: '4rem 0' }}>
          <div className="zavi-container">
            <div className="bento-grid">
              {articles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/without-borders/${art.slug}/`}
                  className="zavi-card bento-span-large"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="zavi-eyebrow">{art.category}</span>
                  <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: '0.6rem 0 0.75rem' }}>
                    {art.title_en}
                  </h2>
                  <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.94rem' }}>{art.summary_en}</p>
                  <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--zavi-gold)', fontWeight: 600 }}>
                    Read Field Note →
                  </div>
                </Link>
              ))}
            </div>
            <AdSlot adsense={settings.adsense} placementId="ad-wb-bottom" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
