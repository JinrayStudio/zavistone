import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '820px' }}>
          <span className="zavi-eyebrow">LEGAL & COMPLIANCE</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: '2.5rem', margin: '0.6rem 0 1.5rem' }}>Privacy Policy</h1>
          <div className="zavi-card" style={{ lineHeight: 1.8, color: 'var(--zavi-warm-gray)' }}>
            <p>ZAVISTONE collects only the personal information voluntarily submitted through our Contact Inquiry and Newsletter forms (such as name, email address, company, country, and inquiry message).</p>
            <p>Submitted information is used solely for responding to inquiries, delivering requested opportunity research briefings, and improving platform services. Users may request deletion or unsubscribe at any time.</p>
            <p>When Google AdSense or analytics tools are enabled, third-party vendors may use cookies in accordance with applicable regional consent requirements.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
