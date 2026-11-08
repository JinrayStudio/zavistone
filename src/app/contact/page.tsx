'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function ContactPage() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: 'partnership',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean form handling / API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({
        name: '',
        email: '',
        company: '',
        inquiryType: 'partnership',
        message: '',
      });
    }, 800);
  };

  return (
    <div className={styles.wrapper}>
      <Header />

      <main className={styles.main}>
        {/* ================================================
            PAGE HERO
            ================================================ */}
        <section className={styles.heroSection}>
          <div className="zavi-container">
            <div className={styles.heroContent}>
              <span className="zavi-eyebrow">{t.contact.eyebrow}</span>
              <h1 className={styles.heroTitle}>{t.contact.title}</h1>
              <p className={styles.heroSubtitle}>{t.contact.subtitle}</p>
            </div>
          </div>
        </section>

        {/* ================================================
            FORM & CONTACT DETAILS GRID
            ================================================ */}
        <section className={styles.contactSection}>
          <div className="zavi-container">
            <div className={styles.contactGrid}>
              {/* Form Column */}
              <div className={`${styles.formCard} zavi-card`}>
                {isSuccess ? (
                  <div className={styles.successState}>
                    <span className={styles.successIcon}>✓</span>
                    <h2 className={styles.successTitle}>{t.contact.formSuccessTitle}</h2>
                    <p className={styles.successDesc}>{t.contact.formSuccessDesc}</p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="zavi-btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name" className={styles.label}>
                        {t.contact.formName}
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your full name"
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>
                          {t.contact.formEmail}
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          placeholder="email@organization.com"
                          className={styles.input}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="company" className={styles.label}>
                          {t.contact.formCompany}
                        </label>
                        <input
                          type="text"
                          id="company"
                          value={formState.company}
                          onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                          placeholder="Company / Fund name"
                          className={styles.input}
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="inquiryType" className={styles.label}>
                        {t.contact.formSubject}
                      </label>
                      <select
                        id="inquiryType"
                        value={formState.inquiryType}
                        onChange={(e) => setFormState({ ...formState, inquiryType: e.target.value })}
                        className={styles.select}
                      >
                        <option value="partnership">Strategic Venture Partnership</option>
                        <option value="pitch">Venture Incubation & Syndication</option>
                        <option value="intelligence">Zavistone Intelligence Access</option>
                        <option value="studio">Jinray Studio Design Collaboration</option>
                        <option value="general">General Executive Inquiry</option>
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="message" className={styles.label}>
                        {t.contact.formMessage}
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Please describe your initiative, objectives, or inquiry..."
                        className={styles.textarea}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="zavi-btn-primary"
                    >
                      {isSubmitting ? t.contact.formSending : t.contact.formSubmit} <span>→</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Info Column */}
              <div className={styles.infoCol}>
                <div className={`${styles.infoCard} zavi-card`}>
                  <span className="zavi-eyebrow">Direct Channels</span>
                  <h3 className={styles.infoCardTitle}>Executive Communications</h3>

                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>{t.contact.directEmail}</span>
                    <a href="mailto:contact@zavistone.com" className={styles.infoVal}>
                      contact@zavistone.com
                    </a>
                  </div>

                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>{t.contact.hqTitle}</span>
                    <span className={styles.infoValText}>{t.contact.hqDesc}</span>
                  </div>

                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Response Horizon</span>
                    <span className={styles.infoValText}>Typically within 24 to 48 business hours</span>
                  </div>
                </div>

                <div className={`${styles.manifestoNote} zavi-card`}>
                  <p className={styles.noteQuote}>
                    &ldquo;Building a legacy beyond borders requires deliberate alignment between visionary ideas, architectural precision, and computational execution.&rdquo;
                  </p>
                  <span className={styles.noteAuthor}>— JINRAY</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
