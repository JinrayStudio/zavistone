'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ArticleItem,
  AuditLog,
  BlockRevision,
  ContactInquiry,
  InquiryStatus,
  IntelligenceSource,
  MediaItem,
  NewsletterSubscriber,
  OpportunityItem,
  PageBlock,
  ServiceItem,
  SiteSettings,
  VentureItem,
} from '@/lib/types/platform';
import { AutomationLog, SignalItem } from '@/lib/types/content';
import PageBuilderTab from '@/components/admin/PageBuilderTab';
import {
  ArticlesPanel,
  InquiriesPanel,
  MediaLibraryPanel,
  OpportunitiesPanel,
  ServicesPanel,
  VenturesPanel,
} from '@/components/admin/ContentBusinessTab';
import {
  AdSenseSettingsPanel,
  DesignSeoBackupPanel,
  IntelligenceAutomationPanel,
} from '@/components/admin/AutomationMonetizationTab';

type TabId =
  | 'dashboard'
  | 'page-builder'
  | 'articles'
  | 'opportunities'
  | 'ventures'
  | 'media'
  | 'services'
  | 'inquiries'
  | 'signals'
  | 'adsense'
  | 'settings';

interface PlatformData {
  storage: { mode: 'supabase' | 'local-json'; supabaseConfigured: boolean };
  settings: SiteSettings;
  blocks: PageBlock[];
  revisions: BlockRevision[];
  articles: ArticleItem[];
  opportunities: OpportunityItem[];
  ventures: VentureItem[];
  services: ServiceItem[];
  inquiries: ContactInquiry[];
  subscribers: NewsletterSubscriber[];
  media: MediaItem[];
  sources: IntelligenceSource[];
  signals: SignalItem[];
  auditLogs: AuditLog[];
  automationLogs: AutomationLog[];
}

export default function ZavistoneControlCenter() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [data, setData] = useState<PlatformData | null>(null);
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/platform', { cache: 'no-store' });
      if (res.status === 401) {
        setIsLoggedIn(false);
        setAuthChecked(true);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as PlatformData;
        setData(json);
        setIsLoggedIn(true);
      }
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setPassword('');
      await loadData();
    } else {
      const err = await res.json();
      setLoginError(err.error || '비밀번호가 올바르지 않습니다.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setIsLoggedIn(false);
    setData(null);
  };

  const postAdmin = async (resource: string, payload: unknown, note?: string) => {
    const res = await fetch('/api/admin/platform', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resource, payload, note }),
    });
    if (res.ok) {
      await loadData();
      showToast('저장 및 공개 페이지 반영 완료');
    } else {
      const err = await res.json();
      showToast(`오류: ${err.error || '저장 실패'}`);
    }
  };

  if (!authChecked) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--zavi-warm-gray)' }}>
        Loading ZAVISTONE Control Center...
      </div>
    );
  }

  if (!isLoggedIn || !data) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
        <div className="zavi-card" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem' }}>
          <span className="zavi-eyebrow">ZAVISTONE CONTROL CENTER</span>
          <h1 className="zavi-heading-serif" style={{ fontSize: '1.85rem', margin: '0.5rem 0 0.75rem' }}>
            관리자 로그인
          </h1>
          <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
            플랫폼 CMS, 페이지 빌더, 사업 기회, 수익화 및 자동화를 관리하려면 관리자 비밀번호를 입력하세요.
          </p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="password"
              required
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: '0.8rem 1rem',
                borderRadius: '6px',
                border: '1px solid var(--zavi-border-subtle)',
                background: 'var(--zavi-navy)',
                color: 'var(--zavi-ivory)',
              }}
            />
            {loginError && <p style={{ color: '#F87171', fontSize: '0.84rem', margin: 0 }}>{loginError}</p>}
            <button type="submit" className="zavi-btn-primary">
              Control Center 접속 →
            </button>
          </form>
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <Link href="/" style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.82rem', textDecoration: 'none' }}>
              ← 공개 사이트로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const menuGroups: { group: string; items: { id: TabId; label: string }[] }[] = [
    { group: 'OVERVIEW', items: [{ id: 'dashboard', label: '대시보드 (Dashboard)' }] },
    { group: 'WEBSITE', items: [{ id: 'page-builder', label: '페이지 빌더 (Page Builder)' }] },
    {
      group: 'CONTENT',
      items: [
        { id: 'articles', label: '게시글 관리 (Articles)' },
        { id: 'opportunities', label: '사업 기회 (Opportunities)' },
        { id: 'ventures', label: '벤처 관리 (Ventures)' },
        { id: 'media', label: '미디어 라이브러리 (Media)' },
      ],
    },
    {
      group: 'BUSINESS',
      items: [
        { id: 'services', label: '서비스 & 가격 (Services)' },
        { id: 'inquiries', label: '고객 문의 & 구독자' },
      ],
    },
    { group: 'AUTOMATION', items: [{ id: 'signals', label: 'Global Signal Radar' }] },
    { group: 'MONETIZATION', items: [{ id: 'adsense', label: 'AdSense 관리자' }] },
    { group: 'SETTINGS', items: [{ id: 'settings', label: '디자인 · SEO · 백업' }] },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '260px 1fr' }}>
      {/* Sidebar */}
      <aside style={{ background: 'var(--zavi-charcoal)', borderRight: '1px solid var(--zavi-border-subtle)', padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ padding: '0 0.5rem 1.25rem', borderBottom: '1px solid var(--zavi-border-subtle)', marginBottom: '1.25rem' }}>
            <div className="zavi-heading-serif" style={{ fontSize: '1.15rem', letterSpacing: '0.12em' }}>ZAVISTONE</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--zavi-gold)', letterSpacing: '0.12em' }}>CONTROL CENTER</div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {menuGroups.map((grp) => (
              <div key={grp.group}>
                <div style={{ fontSize: '0.66rem', fontWeight: 700, color: 'var(--zavi-warm-gray)', letterSpacing: '0.14em', padding: '0 0.5rem', marginBottom: '0.4rem' }}>
                  {grp.group}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  {grp.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      style={{
                        textAlign: 'left',
                        padding: '0.55rem 0.75rem',
                        borderRadius: '6px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.84rem',
                        fontWeight: activeTab === item.id ? 600 : 400,
                        background: activeTab === item.id ? 'rgba(185, 167, 123, 0.16)' : 'transparent',
                        color: activeTab === item.id ? 'var(--zavi-gold)' : 'var(--zavi-ivory)',
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--zavi-border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link href="/" target="_blank" className="zavi-btn-secondary" style={{ padding: '0.5rem', fontSize: '0.78rem' }}>
            공개 사이트 열기 ↗
          </Link>
          <button type="button" onClick={handleLogout} className="zavi-btn-secondary" style={{ padding: '0.5rem', fontSize: '0.78rem' }}>
            로그아웃
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ padding: '2rem 2.5rem', overflowY: 'auto' }}>
        {toast && (
          <div
            style={{
              position: 'fixed',
              bottom: '1.5rem',
              right: '1.5rem',
              zIndex: 300,
              background: 'var(--zavi-gold)',
              color: 'var(--zavi-navy)',
              padding: '0.75rem 1.25rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.88rem',
            }}
          >
            {toast}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <span className="zavi-eyebrow">OVERVIEW</span>
                <h1 className="zavi-heading-serif" style={{ fontSize: '2rem', margin: '0.3rem 0 0' }}>
                  플랫폼 운영 현황
                </h1>
              </div>
              <div
                style={{
                  padding: '0.5rem 0.9rem',
                  borderRadius: '6px',
                  border: '1px solid var(--zavi-border-gold)',
                  fontSize: '0.78rem',
                  color: 'var(--zavi-gold)',
                }}
              >
                저장소 모드: {data.storage.supabaseConfigured ? 'Supabase PostgreSQL 연결됨' : 'Local JSON 영속 스토어 (스테이징/로컬)'}
              </div>
            </div>

            <div className="bento-grid" style={{ marginBottom: '2rem' }}>
              <div className="zavi-card bento-span-small">
                <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>발행된 게시글</div>
                <div className="zavi-heading-serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>{data.articles.length}</div>
              </div>
              <div className="zavi-card bento-span-small">
                <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>사업 기회 후보</div>
                <div className="zavi-heading-serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>{data.opportunities.length}</div>
              </div>
              <div className="zavi-card bento-span-small">
                <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>접수된 고객 문의</div>
                <div className="zavi-heading-serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>{data.inquiries.length}</div>
              </div>
              <div className="zavi-card bento-span-small">
                <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>뉴스레터 구독자</div>
                <div className="zavi-heading-serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>{data.subscribers.length}</div>
              </div>
            </div>

            <div className="zavi-card">
              <h2 className="zavi-heading-serif" style={{ fontSize: '1.25rem', marginTop: 0 }}>
                최근 관리자 활동 로그 (Audit Log)
              </h2>
              {data.auditLogs.length === 0 ? (
                <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.86rem' }}>아직 기록된 변경 이력이 없습니다.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.82rem' }}>
                  {data.auditLogs.slice(0, 8).map((log) => (
                    <div key={log.id}>
                      <span style={{ color: 'var(--zavi-gold)' }}>{log.created_at.slice(0, 19).replace('T', ' ')}</span> · <strong>{log.action}</strong> — {log.details}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'page-builder' && (
          <PageBuilderTab
            blocks={data.blocks}
            revisions={data.revisions}
            onSaveBlocks={(updated, note) => postAdmin('blocks', { pageId: 'home', blocks: updated }, note)}
            onRestoreRevision={(revisionId) => postAdmin('restore_revision', { pageId: 'home', revisionId })}
          />
        )}

        {activeTab === 'articles' && (
          <ArticlesPanel
            articles={data.articles}
            onSave={(item) => postAdmin('article', item)}
            onDelete={async (slug) => {
              const res = await fetch(`/api/admin/platform?resource=article&id=${encodeURIComponent(slug)}`, { method: 'DELETE' });
              if (res.ok) {
                await loadData();
                showToast('게시글 삭제 완료');
              }
            }}
          />
        )}

        {activeTab === 'opportunities' && (
          <OpportunitiesPanel
            opportunities={data.opportunities}
            onSave={(item) => postAdmin('opportunity', item)}
          />
        )}

        {activeTab === 'ventures' && (
          <VenturesPanel
            ventures={data.ventures}
            onSave={(item) => postAdmin('venture', item)}
          />
        )}

        {activeTab === 'media' && (
          <MediaLibraryPanel media={data.media} onRefresh={loadData} />
        )}

        {activeTab === 'services' && (
          <ServicesPanel
            services={data.services}
            onSave={(item) => postAdmin('service', item)}
          />
        )}

        {activeTab === 'inquiries' && (
          <InquiriesPanel
            inquiries={data.inquiries}
            subscribers={data.subscribers}
            onUpdateInquiry={(id: string, status: InquiryStatus, admin_notes: string) =>
              postAdmin('inquiry', { id, status, admin_notes })
            }
          />
        )}

        {activeTab === 'signals' && (
          <IntelligenceAutomationPanel
            sources={data.sources}
            signals={data.signals}
            automationLogs={data.automationLogs}
            onSaveSource={(src) => postAdmin('source', src)}
            onRefresh={loadData}
          />
        )}

        {activeTab === 'adsense' && (
          <AdSenseSettingsPanel
            settings={data.settings}
            onSaveSettings={(next) => postAdmin('settings', next)}
          />
        )}

        {activeTab === 'settings' && (
          <DesignSeoBackupPanel
            settings={data.settings}
            auditLogs={data.auditLogs}
            onSaveSettings={(next) => postAdmin('settings', next)}
            onRefresh={loadData}
          />
        )}
      </main>
    </div>
  );
}
