import Link from 'next/link';
import ReportCard from '@/components/ReportCard';
import { getSignals } from '@/lib/signals';
import styles from './page.module.css';

// Sample fallback report data
const reports = [
    {
        id: 'intelligence-standard-2026',
        title: 'The Ascendance of the Intelligence Standard and Financialization of Compute',
        category: 'Strategic Alpha',
        date: 'FEB 02, 2026',
        summary: 'Strategic intelligence on the transition from Labor-Capital to Intelligence-Compute production model. Analysis of Compute as a reserve asset class.',
        isPremium: true,
    },
    {
        id: 'ai-transition',
        title: 'The Sovereign AI Moat and Infrastructure Real Estate',
        category: 'Infrastructure',
        date: 'JAN 28, 2026',
        summary: 'Deep dive into specialized GPU data center clusters and sovereign compute mandates shaping capital flows.',
        isPremium: true,
    },
    {
        id: 'vaso-infrastructure',
        title: 'VASO Infrastructure: Enterprise Evidence Management Framework',
        category: 'Technology',
        date: 'JAN 20, 2026',
        summary: 'Compliance solutions and automated audit trails powering institutional digital asset adoption.',
        isPremium: false,
    },
];

const categories = ['All', 'Strategic Alpha', 'Infrastructure', 'AI & Compute', 'Macro Economy', 'Digital Assets'];

export default async function IntelligencePage() {
    // Fetch live selected signals
    let liveSignals = await getSignals('selected', 6);
    if (liveSignals.length === 0) {
        const allSignals = await getSignals(undefined, 6);
        liveSignals = allSignals.filter((s) => s.total_score >= 65);
    }

    return (
        <div className={styles.page}>
            {/* Header / Hero Banner */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.betaBadge}>Zavistone Intelligence — Beta</div>
                    <h1 className={styles.title}>Global Signal Radar</h1>
                    <p className={styles.subtitle}>
                        Zavistone monitors global information and identifies signals worth watching.
                    </p>
                </div>
            </section>

            {/* Live Signals Section */}
            <section className={styles.signalsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Real-Time Market Signals</h2>
                        <span className={styles.liveIndicator}>● LIVE FEED</span>
                    </div>

                    {liveSignals.length === 0 ? (
                        <div className={styles.noSignals}>
                            <p>No active signals detected today. Run scan via Admin panel.</p>
                        </div>
                    ) : (
                        <div className={styles.signalsGrid}>
                            {liveSignals.map((signal) => {
                                const isHigh = signal.total_score >= 80;
                                return (
                                    <div key={signal.dedupe_key} className={styles.signalCard}>
                                        <div className={styles.cardHeader}>
                                            <span className={`${styles.scorePill} ${isHigh ? styles.highPill : styles.watchPill}`}>
                                                {signal.total_score} PTS • {isHigh ? 'HIGH SIGNAL' : 'WATCH'}
                                            </span>
                                            <span className={styles.sourceTag}>{signal.source_name}</span>
                                        </div>

                                        <h3 className={styles.signalTitle}>{signal.title}</h3>
                                        <p className={styles.signalDesc}>{signal.summary}</p>

                                        <div className={styles.cardFooter}>
                                            <span className={styles.category}>{signal.category}</span>
                                            <a
                                                href={signal.source_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className={styles.sourceLink}
                                            >
                                                View Source ↗
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Category Filters */}
            <section className={styles.filters}>
                <div className={styles.container}>
                    <div className={styles.categoryList}>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`${styles.categoryBtn} ${category === 'All' ? styles.active : ''}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Strategic Reports Grid */}
            <section className={styles.reports}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Featured Research & Reports</h2>
                    <div className={styles.grid}>
                        {reports.map((report) => (
                            <ReportCard key={report.id} {...report} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <div className={styles.ctaContent}>
                        <h2 className={styles.ctaTitle}>Unlock Institutional Insights</h2>
                        <p className={styles.ctaText}>
                            Get direct access to Zavistone proprietary research library and custom signal alerts.
                        </p>
                        <Link href="/contact" className={styles.ctaBtn}>Request Access</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
