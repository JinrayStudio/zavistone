import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllPosts } from '@/lib/posts';
import JournalClient from './JournalClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Journal & Strategic Research | Zavistone',
  description: 'In-depth research reports, macroeconomic whitepapers, and strategic essays on the Intelligence-Compute economic paradigm.',
};

export default function JournalPage() {
  const posts = getAllPosts();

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
              <span className="zavi-eyebrow">Strategic Intelligence</span>
              <h1 className={styles.heroTitle}>The Journal</h1>
              <p className={styles.heroSubtitle}>
                Long-form strategic whitepapers, macroeconomic essays, and empirical research on sovereign compute, digital asset architecture, and enterprise verification.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================
            JOURNAL CLIENT SECTION
            ================================================ */}
        <section className={styles.journalListSection}>
          <JournalClient initialPosts={posts} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
