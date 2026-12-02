import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CookiesPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container" style={{ maxWidth: '820px' }}>
          <span className="zavi-eyebrow">LEGAL & COMPLIANCE</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: '2.5rem', margin: '0.6rem 0 1.5rem' }}>Cookie Policy</h1>
          <div className="zavi-card" style={{ lineHeight: 1.8, color: 'var(--zavi-warm-gray)' }}>
            <p>ZAVISTONE uses essential cookies for language preference (`zavi_lang`) and secure administrator authentication (`admin_session`).</p>
            <p>If Google Analytics or Google AdSense is activated by the site administrator, additional analytics or advertising cookies may be used subject to browser settings and regional consent controls.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
