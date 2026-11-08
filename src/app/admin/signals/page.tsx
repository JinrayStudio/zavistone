'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { SignalItem, SignalStatus } from '@/lib/types/content';

export default function AdminSignalsPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState('');
    const [signals, setSignals] = useState<SignalItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [scanning, setScanning] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            if (res.ok) {
                setIsLoggedIn(true);
                fetchSignals();
            } else {
                setError('잘못된 비밀번호입니다.');
            }
        } catch {
            setError('로그인 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const fetchSignals = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/admin/signals');
            if (res.ok) {
                const data = await res.json();
                setSignals(data.signals || []);
            } else if (res.status === 401) {
                setIsLoggedIn(false);
            } else {
                const data = await res.json();
                setError(data.error || '신호 목록을 불러오는데 실패했습니다.');
            }
        } catch {
            setError('신호 목록을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleRunScan = async () => {
        setScanning(true);
        setMessage('');
        setError('');

        try {
            const res = await fetch('/api/admin/signals/scan', { method: 'POST' });
            const data = await res.json();

            if (res.ok && data.success) {
                setMessage(`⚡ ${data.message}`);
                fetchSignals();
            } else {
                setError(data.error || 'Signal Scan 실행 실패');
            }
        } catch {
            setError('Signal Scan 수행 중 오류가 발생했습니다.');
        } finally {
            setScanning(false);
        }
    };

    const handleStatusUpdate = async (dedupeKey: string, newStatus: SignalStatus) => {
        try {
            const res = await fetch('/api/admin/signals', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dedupe_key: dedupeKey, status: newStatus }),
            });

            if (res.ok) {
                setSignals((prev) =>
                    prev.map((s) => (s.dedupe_key === dedupeKey ? { ...s, status: newStatus } : s))
                );
            }
        } catch {
            setError('상태 업데이트 오류');
        }
    };

    useEffect(() => {
        fetch('/api/admin/signals').then((res) => {
            if (res.ok) {
                setIsLoggedIn(true);
                fetchSignals();
            }
        });
    }, []);

    if (!isLoggedIn) {
        return (
            <main className={styles.main}>
                <div className={styles.loginContainer}>
                    <div className={styles.loginBox}>
                        <h1 className={styles.loginTitle}>
                            ZAVISTONE<span className={styles.redDot}>.</span>
                        </h1>
                        <p className={styles.loginSubtitle}>Signal Engine Admin</p>

                        <form onSubmit={handleLogin} className={styles.loginForm}>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="비밀번호 입력"
                                className={styles.passwordInput}
                                autoFocus
                            />
                            <button type="submit" className={styles.loginBtn} disabled={loading}>
                                {loading ? '로그인 중...' : '로그인'}
                            </button>
                        </form>
                        {error && <p className={styles.error}>{error}</p>}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.main}>
            <header className={styles.header}>
                <div className={styles.headerContainer}>
                    <Link href="/" className={styles.logo}>
                        ZAVISTONE<span className={styles.redDot}>.</span>
                    </Link>
                    <div className={styles.navLinks}>
                        <Link href="/admin" className={styles.navLink}>Content Manager</Link>
                        <span className={styles.headerTitle}>Signal Engine V1</span>
                    </div>
                </div>
            </header>

            <div className={styles.container}>
                <div className={styles.titleRow}>
                    <div>
                        <h1 className={styles.title}>TOP SIGNALS TODAY</h1>
                        <p className={styles.subtitle}>Automated Intelligence Collector & 100-Point Scoring Engine</p>
                    </div>
                    <button
                        onClick={handleRunScan}
                        className={styles.scanBtn}
                        disabled={scanning}
                    >
                        {scanning ? 'Scanning Sources...' : '⚡ Run Signal Scan'}
                    </button>
                </div>

                {message && <div className={styles.successMsg}>{message}</div>}
                {error && <div className={styles.errorMsg}>{error}</div>}

                {loading && !scanning ? (
                    <div className={styles.loading}>불러오는 중...</div>
                ) : signals.length === 0 ? (
                    <div className={styles.empty}>
                        <p>수집된 신호가 없습니다. [⚡ Run Signal Scan] 버튼을 눌러 스캔을 시작하세요.</p>
                        <button onClick={handleRunScan} className={styles.scanBtn} disabled={scanning}>
                            Run First Scan
                        </button>
                    </div>
                ) : (
                    <div className={styles.signalList}>
                        {signals.map((signal) => {
                            const isHigh = signal.total_score >= 80;
                            const isWatch = signal.total_score >= 65 && signal.total_score < 80;

                            return (
                                <div key={signal.dedupe_key} className={styles.signalCard}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.scoreBadge} data-score={isHigh ? 'high' : isWatch ? 'watch' : 'low'}>
                                            <span className={styles.scoreNumber}>{signal.total_score}</span>
                                            <span className={styles.scoreLabel}>
                                                {isHigh ? 'HIGH SIGNAL' : isWatch ? 'WATCH' : 'IGNORE'}
                                            </span>
                                        </div>

                                        <div className={styles.sourceMeta}>
                                            <span className={styles.sourceName}>{signal.source_name}</span>
                                            <span className={styles.badgeTier}>{signal.source_type}</span>
                                            <span className={styles.categoryTag}>{signal.category}</span>
                                        </div>
                                    </div>

                                    <h3 className={styles.signalTitle}>{signal.title}</h3>
                                    <p className={styles.signalSummary}>{signal.summary}</p>

                                    {/* Breakdown */}
                                    <div className={styles.breakdownGrid}>
                                        <span>Impact: {signal.impact_score}/25</span>
                                        <span>Novelty: {signal.novelty_score}/20</span>
                                        <span>Market: {signal.market_score}/20</span>
                                        <span>Trend: {signal.trend_score}/15</span>
                                        <span>Source: {signal.source_score}/10</span>
                                        <span>Searfit: {signal.searfit_score}/10</span>
                                    </div>

                                    <div className={styles.cardFooter}>
                                        <div className={styles.actionGroup}>
                                            <button
                                                onClick={() => handleStatusUpdate(signal.dedupe_key, 'selected')}
                                                className={`${styles.actionBtn} ${signal.status === 'selected' ? styles.selectedBtn : ''}`}
                                            >
                                                {signal.status === 'selected' ? '✓ SELECTED' : 'SELECT'}
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(signal.dedupe_key, 'ignored')}
                                                className={`${styles.actionBtn} ${signal.status === 'ignored' ? styles.ignoredBtn : ''}`}
                                            >
                                                IGNORE
                                            </button>
                                            <a
                                                href={signal.source_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className={styles.sourceLink}
                                            >
                                                VIEW SOURCE ↗
                                            </a>
                                        </div>

                                        <span className={styles.pubTime}>
                                            {new Date(signal.published_at).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </main>
    );
}
