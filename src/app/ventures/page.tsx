import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSiteSettings, getVentures } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function VenturesPage() {
  const [settings, ventures] = await Promise.all([getSiteSettings(), getVentures(false)]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1 }}>
        <section style={{ padding: '5rem 0 3.5rem', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
          <div className="zavi-container">
            <span className="zavi-eyebrow">ZAVISTONE VENTURES PORTFOLIO</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', margin: '0.75rem 0 1rem' }}>
              Selected Ventures & Digital Initiatives
            </h1>
            <p style={{ color: 'var(--zavi-warm-gray)', maxWidth: '720px', fontSize: '1.08rem' }}>
              Validated opportunities translated into independent digital media, creative studio operations, and software initiatives.
            </p>
          </div>
        </section>

        <section style={{ padding: '4rem 0' }}>
          <div className="zavi-container">
            <div className="bento-grid">
              {ventures.map((v) => (
                <Link
                  key={v.slug}
                  href={`/ventures/${v.slug}/`}
                  className="zavi-card bento-span-medium"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span className="zavi-eyebrow">{v.category}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)', border: '1px solid var(--zavi-border-gold)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                        {v.status}
                      </span>
                    </div>
                    <h2 className="zavi-heading-serif" style={{ fontSize: '1.6rem', margin: '0 0 0.7rem' }}>{v.name}</h2>
                    <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.92rem' }}>{v.description_en}</p>
                  </div>
                  <span style={{ marginTop: '1.25rem', color: 'var(--zavi-gold)', fontSize: '0.84rem', fontWeight: 600 }}>
                    View Venture Profile →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
