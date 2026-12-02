import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '820px' }}>
          <span className="zavi-eyebrow">LEGAL & COMPLIANCE</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: '2.5rem', margin: '0.6rem 0 1.5rem' }}>Terms of Service</h1>
          <div className="zavi-card" style={{ lineHeight: 1.8, color: 'var(--zavi-warm-gray)' }}>
            <p>All editorial briefs, opportunity evaluations, and intelligence reports published on ZAVISTONE are provided for informational and strategic research purposes.</p>
            <p>Commercial advisory engagements (Opportunity Scan, Validation Sprint, Strategic Connection) are governed by separate written scope agreements.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
