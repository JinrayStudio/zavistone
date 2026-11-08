'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export type ContentStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived';

interface ContentItemUI {
    slug: string;
    title: string;
    category?: string;
    content_type?: string;
    status: ContentStatus;
    published_at?: string;
    opportunity_score?: number;
    seo_score?: number;
    name?: string;
    sha?: string;
}

export default function AdminPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState('');
    const [posts, setPosts] = useState<ContentItemUI[]>([]);
    const [loading, setLoading] = useState(false);
    const [syncing, setSyncing] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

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
                fetchPosts();
            } else {
                setError('잘못된 비밀번호입니다.');
            }
        } catch {
            setError('로그인 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const fetchPosts = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/admin/posts');
            if (res.ok) {
                const data = await res.json();
                if (data.posts) {
                    setPosts(data.posts);
                } else if (data.files) {
                    const mapped = data.files.map((f: { name: string; sha?: string }) => {
                        const slug = f.name.replace(/\.(mdx?|md)$/, '');
                        return {
                            slug,
                            title: slug.replace(/-/g, ' ').toUpperCase(),
                            status: 'published' as ContentStatus,
                            name: f.name,
                            sha: f.sha,
                        };
                    });
                    setPosts(mapped);
                }
            } else if (res.status === 401) {
                setIsLoggedIn(false);
            } else {
                const data = await res.json();
                setError(data.error || '글 목록을 불러오는데 실패했습니다.');
            }
        } catch {
            setError('글 목록을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (slug: string, newStatus: ContentStatus) => {
        setLoading(true);
        setMessage('');
        setError('');

        try {
            const res = await fetch('/api/admin/posts', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ slug, status: newStatus }),
            });

            if (res.ok) {
                setPosts(prev => prev.map(p => p.slug === slug ? { ...p, status: newStatus } : p));
                setMessage(`[${slug}] 상태가 '${newStatus}'(으)로 업데이트되었습니다.`);
            } else {
                const data = await res.json();
                setError(data.error || '상태 업데이트 실패');
            }
        } catch {
            setError('상태 업데이트 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleSync = async () => {
        setSyncing(true);
        setMessage('');
        setError('');

        try {
            const res = await fetch('/api/admin/sync', { method: 'POST' });
            const data = await res.json();

            if (res.ok && data.success) {
                setMessage(`MDX ↔ Supabase 동기화 완료 (${data.syncedCount}개 처리됨)`);
                fetchPosts();
            } else {
                setError(data.message || data.error || '동기화 실패 (Supabase 환경변수를 확인하세요)');
            }
        } catch {
            setError('동기화 중 오류 발생');
        } finally {
            setSyncing(false);
        }
    };

    const handleDelete = async (post: ContentItemUI) => {
        if (deleteConfirm !== post.slug) {
            setDeleteConfirm(post.slug);
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`/api/admin/posts/${post.slug}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sha: post.sha }),
            });

            if (res.ok) {
                setPosts(posts.filter(p => p.slug !== post.slug));
                setDeleteConfirm(null);
                setMessage(`[${post.slug}] 삭제 완료`);
            } else {
                const data = await res.json();
                setError(data.error || '삭제 실패');
            }
        } catch {
            setError('삭제 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetch('/api/admin/posts').then(res => {
            if (res.ok) {
                setIsLoggedIn(true);
                fetchPosts();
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
                        <p className={styles.loginSubtitle}>Intelligence OS Admin</p>

                        <form onSubmit={handleLogin} className={styles.loginForm}>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="비밀번호 입력"
                                className={styles.passwordInput}
                                autoFocus
                            />
                            <button
                                type="submit"
                                className={styles.loginBtn}
                                disabled={loading}
                            >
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
                    <span className={styles.headerTitle}>Intelligence OS Foundation (Phase 1)</span>
                </div>
            </header>

            <div className={styles.container}>
                <div className={styles.titleRow}>
                    <div>
                        <h1 className={styles.title}>Content Management Workflow</h1>
                        <p className={styles.subtitle}>Status Control & Metadata Sync</p>
                    </div>
                    <div className={styles.btnGroup}>
                        <button
                            onClick={handleSync}
                            className={styles.syncBtn}
                            disabled={syncing}
                        >
                            {syncing ? 'Syncing...' : '🔄 Sync MDX ↔ DB'}
                        </button>
                        <Link href="/admin/upload" className={styles.newBtn}>
                            + 새 글 작성
                        </Link>
                    </div>
                </div>

                {message && <div className={styles.successMsg}>{message}</div>}
                {error && <div className={styles.errorMsg}>{error}</div>}

                {loading && !syncing ? (
                    <div className={styles.loading}>불러오는 중...</div>
                ) : posts.length === 0 ? (
                    <div className={styles.empty}>
                        <p>등록된 글이 없습니다.</p>
                        <Link href="/admin/upload" className={styles.newBtn}>
                            첫 글 작성하기
                        </Link>
                    </div>
                ) : (
                    <div className={styles.postList}>
                        {posts.map((post) => {
                            return (
                                <div key={post.slug} className={styles.postItem}>
                                    <div className={styles.postInfo}>
                                        <div className={styles.postTitleRow}>
                                            <span className={styles.postName}>{post.title}</span>
                                            <span className={`${styles.statusBadge} ${styles[post.status || 'published']}`}>
                                                {(post.status || 'published').toUpperCase()}
                                            </span>
                                        </div>
                                        <div className={styles.postMeta}>
                                            <span>Category: {post.category || 'Research'}</span>
                                            {typeof post.opportunity_score === 'number' && (
                                                <span>Score: {post.opportunity_score} pts</span>
                                            )}
                                            <Link
                                                href={`/market-views/${post.slug}`}
                                                className={styles.viewLink}
                                                target="_blank"
                                            >
                                                VIEW ↗
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Workflow Controls: VIEW, EDIT, REVIEW, APPROVE, REJECT, ARCHIVE */}
                                    <div className={styles.postActions}>
                                        <div className={styles.workflowGroup}>
                                            <button
                                                onClick={() => handleStatusUpdate(post.slug, 'review')}
                                                className={`${styles.actionChip} ${post.status === 'review' ? styles.activeChip : ''}`}
                                                title="REVIEW"
                                            >
                                                REVIEW
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(post.slug, 'approved')}
                                                className={`${styles.actionChip} ${post.status === 'approved' ? styles.activeChip : ''}`}
                                                title="APPROVE"
                                            >
                                                APPROVE
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(post.slug, 'draft')}
                                                className={`${styles.actionChip} ${post.status === 'draft' ? styles.activeChip : ''}`}
                                                title="REJECT (To Draft)"
                                            >
                                                REJECT
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(post.slug, 'archived')}
                                                className={`${styles.actionChip} ${post.status === 'archived' ? styles.activeChip : ''}`}
                                                title="ARCHIVE"
                                            >
                                                ARCHIVE
                                            </button>
                                        </div>

                                        <div className={styles.editGroup}>
                                            <Link
                                                href={`/admin/edit/${post.slug}`}
                                                className={styles.editBtn}
                                            >
                                                EDIT
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(post)}
                                                className={`${styles.deleteBtn} ${deleteConfirm === post.slug ? styles.confirm : ''}`}
                                            >
                                                {deleteConfirm === post.slug ? '확인' : '삭제'}
                                            </button>
                                        </div>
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
