'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';

const INQUIRY_TYPES = [
  'General Inquiry',
  'Opportunity Research',
  'Business Validation',
  'Strategic Connection',
  'Partnership',
  'Media Inquiry',
];

export default function ContactPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    country: '',
    inquiryType: 'Opportunity Research',
    message: '',
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessId(data.id);
        setForm({
          name: '',
          company: '',
          email: '',
          country: '',
          inquiryType: 'Opportunity Research',
          message: '',
          consent: false,
        });
      } else {
        setErrorMsg(data.error || 'Submission failed');
      }
    } catch {
      setErrorMsg('Network error occurred while submitting.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.8rem 1rem',
    borderRadius: '6px',
    border: '1px solid var(--zavi-border-subtle)',
    background: 'var(--zavi-navy)',
    color: 'var(--zavi-ivory)',
    fontSize: '0.95rem',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ flex: 1, padding: '5rem 0' }}>
        <div className="zavi-container">
          <div style={{ maxWidth: '720px', marginBottom: '2.5rem' }}>
            <span className="zavi-eyebrow">CONTACT & INQUIRIES</span>
            <h1 className="zavi-heading-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', margin: '0.6rem 0 1rem' }}>
              {lang === 'ko' ? '글로벌 사업 및 검증 문의' : 'Start a Strategic Conversation'}
            </h1>
            <p style={{ color: 'var(--zavi-warm-gray)' }}>
              {lang === 'ko'
                ? '시장 기회 조사, 사업성 검증, 글로벌 파트너 연결, 미디어 및 파트너십 문의를 접수하시면 ZAVISTONE Control Center에 즉시 기록되어 검토됩니다.'
                : 'Submit an inquiry for Opportunity Scan, Validation Sprint, Strategic Connection, or partnership. All submissions are persisted directly to our Lead Desk.'}
            </p>
          </div>

          <div className="bento-grid">
            <div className="zavi-card bento-span-wide">
              {successId ? (
                <div style={{ padding: '2rem 0' }}>
                  <span className="zavi-eyebrow">INQUIRY RECEIVED</span>
                  <h2 className="zavi-heading-serif" style={{ fontSize: '1.8rem', margin: '0.6rem 0' }}>
                    {lang === 'ko' ? '문의가 정상 접수되었습니다.' : 'Your inquiry has been recorded.'}
                  </h2>
                  <p style={{ color: 'var(--zavi-warm-gray)', marginBottom: '1.5rem' }}>
                    Reference ID: <code>{successId}</code>
                  </p>
                  <button type="button" className="zavi-btn-secondary" onClick={() => setSuccessId(null)}>
                    {lang === 'ko' ? '새 문의 작성' : 'Send Another Inquiry'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    <div>
                      <label htmlFor="c-name" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                        {lang === 'ko' ? '성함 *' : 'Name *'}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        style={inputStyle}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                        {lang === 'ko' ? '이메일 *' : 'Email *'}
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        style={inputStyle}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    <div>
                      <label htmlFor="c-company" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                        {lang === 'ko' ? '회사 / 소속' : 'Company / Organization'}
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        style={inputStyle}
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-country" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                        {lang === 'ko' ? '국가' : 'Country'}
                      </label>
                      <input
                        id="c-country"
                        type="text"
                        style={inputStyle}
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-type" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                      {lang === 'ko' ? '문의 유형' : 'Inquiry Type'}
                    </label>
                    <select
                      id="c-type"
                      style={inputStyle}
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    >
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-msg" style={{ display: 'block', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                      {lang === 'ko' ? '문의 내용 *' : 'Message *'}
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      required
                      style={inputStyle}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--zavi-warm-gray)' }}>
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      required
                    />
                    <span>
                      {lang === 'ko'
                        ? '문의 응대를 위한 개인정보 수집 및 이용에 동의합니다.'
                        : 'I consent to the collection and processing of my inquiry data under the Privacy Policy.'}
                    </span>
                  </label>

                  {errorMsg && <p style={{ color: '#F87171', fontSize: '0.86rem', margin: 0 }}>{errorMsg}</p>}

                  <button type="submit" disabled={submitting} className="zavi-btn-primary" style={{ alignSelf: 'flex-start' }}>
                    {submitting ? (lang === 'ko' ? '전송 중...' : 'Submitting...') : (lang === 'ko' ? '문의 접수하기 →' : 'Submit Inquiry →')}
                  </button>
                </form>
              )}
            </div>

            <div className="zavi-card bento-span-medium">
              <span className="zavi-eyebrow">DIRECT CHANNELS</span>
              <h2 className="zavi-heading-serif" style={{ fontSize: '1.4rem', margin: '0.6rem 0 1rem' }}>
                ZAVISTONE Desk
              </h2>
              <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.9rem' }}>
                Global Opportunity Intelligence & Venture Platform founded by JINRAY.
              </p>
              <div style={{ marginTop: '1.5rem', fontSize: '0.86rem', color: 'var(--zavi-ivory)' }}>
                <div><strong>Domain:</strong> https://zavistone.com</div>
                <div style={{ marginTop: '0.5rem' }}><strong>Operations:</strong> Seoul · Global Remote</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
