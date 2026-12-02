import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSiteSettings, getVentures } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function VentureDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, ventures] = await Promise.all([getSiteSettings(), getVentures(false)]);
  const venture = ventures.find((v) => v.slug === slug);

  if (!venture) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '860px' }}>
          <Link href="/ventures/" style={{ color: 'var(--zavi-gold)', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← Back to Ventures
          </Link>
          <div style={{ marginTop: '1.5rem' }}>
            <span className="zavi-eyebrow">{venture.category} · {venture.status}</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', margin: '0.6rem 0 1rem' }}>
              {venture.name}
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--zavi-gold)', marginBottom: '1.5rem' }}>
              {venture.tagline_en}
            </p>
            <div className="zavi-card">
              <p style={{ color: 'var(--zavi-ivory)', lineHeight: 1.8, margin: 0 }}>
                {venture.description_en}
              </p>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact/?type=Partnership" className="zavi-btn-primary">
                Partnership Inquiry →
              </Link>
              <Link href="/ventures/" className="zavi-btn-secondary">
                All Ventures
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
