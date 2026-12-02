import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function DisclaimerPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '820px' }}>
          <span className="zavi-eyebrow">LEGAL & COMPLIANCE</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: '2.5rem', margin: '0.6rem 0 1.5rem' }}>Disclaimer</h1>
          <div className="zavi-card" style={{ lineHeight: 1.8, color: 'var(--zavi-warm-gray)' }}>
            <p>ZAVISTONE is an independent Global Opportunity Intelligence and venture platform. It is not a registered investment advisor, broker-dealer, or financial institution.</p>
            <p>Opportunity evaluation scores and intelligence signals represent structured analytical assessments based on available public data and do not constitute financial advice or guarantee commercial returns.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
