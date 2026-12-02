import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getServices, getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, services] = await Promise.all([getSiteSettings(), getServices(false)]);
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '880px' }}>
          <Link href="/opportunity/" style={{ color: 'var(--zavi-gold)', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← Back to Opportunity
          </Link>
          <div style={{ marginTop: '1.5rem' }}>
            <span className="zavi-eyebrow">{service.delivery_period} · {service.active ? 'AVAILABLE' : 'BY REQUEST'}</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', margin: '0.6rem 0 1rem' }}>
              {service.name_en}
            </h1>
            <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              {service.description_en}
            </p>
          </div>

          <div className="zavi-card" style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--zavi-gold)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Indicative Pilot Pricing
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0.4rem 0 1rem' }}>
              {service.price_display}
            </div>
            <h2 className="zavi-heading-serif" style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              Deliverables & Scope
            </h2>
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--zavi-ivory)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {service.deliverables_en.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href={`/contact/?service=${service.slug}`} className="zavi-btn-primary">
              Request Consultation / Proposal →
            </Link>
            <Link href="/opportunity/" className="zavi-btn-secondary">
              Compare Services
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
