'use client';

import { useState } from 'react';
import {
  ArticleItem,
  ContactInquiry,
  InquiryStatus,
  MediaItem,
  NewsletterSubscriber,
  OpportunityItem,
  ServiceItem,
  VentureItem,
} from '@/lib/types/platform';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.6rem 0.8rem',
  borderRadius: '6px',
  border: '1px solid var(--zavi-border-subtle)',
  background: 'var(--zavi-navy)',
  color: 'var(--zavi-ivory)',
  fontSize: '0.86rem',
};

export function ArticlesPanel({
  articles,
  onSave,
  onDelete,
}: {
  articles: ArticleItem[];
  onSave: (item: ArticleItem) => Promise<void>;
  onDelete: (slug: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState<ArticleItem | null>(null);

  const startNew = () => {
    const now = new Date().toISOString();
    setEditing({
      id: `art-${Date.now()}`,
      slug: `report-${Date.now()}`,
      section: 'intelligence',
      category: 'Global Markets',
      tags: ['Opportunity'],
      title_en: '',
      title_ko: '',
      summary_en: '',
      summary_ko: '',
      body_en: '',
      body_ko: '',
      featured_image: '/hero-bg.jpg',
      author: 'ZAVISTONE Research',
      source_name: 'ZAVISTONE Research',
      source_url: '',
      verification_status: 'VERIFIED',
      status: 'published',
      seo_title: '',
      seo_description: '',
      published_at: now,
      updated_at: now,
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
          콘텐츠 & 게시글 관리 ({articles.length})
        </h2>
        <button type="button" className="zavi-btn-primary" onClick={startNew}>
          + 새 게시글 작성
        </button>
      </div>

      {editing && (
        <div className="zavi-card" style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>섹션</label>
              <select style={inputStyle} value={editing.section} onChange={(e) => setEditing({ ...editing, section: e.target.value as ArticleItem['section'] })}>
                <option value="intelligence">Intelligence</option>
                <option value="without-borders">Without Borders</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>URL Slug</label>
              <input style={inputStyle} value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>카테고리</label>
              <input style={inputStyle} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>발행 상태</label>
              <select style={inputStyle} value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as ArticleItem['status'] })}>
                <option value="published">Published (발행)</option>
                <option value="draft">Draft (임시저장)</option>
                <option value="scheduled">Scheduled (예약발행)</option>
                <option value="private">Private (비공개)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (EN)</label>
              <input style={inputStyle} value={editing.title_en} onChange={(e) => setEditing({ ...editing, title_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (KO)</label>
              <input style={inputStyle} value={editing.title_ko} onChange={(e) => setEditing({ ...editing, title_ko: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>요약 (EN)</label>
              <textarea rows={2} style={inputStyle} value={editing.summary_en} onChange={(e) => setEditing({ ...editing, summary_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>요약 (KO)</label>
              <textarea rows={2} style={inputStyle} value={editing.summary_ko} onChange={(e) => setEditing({ ...editing, summary_ko: e.target.value })} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>본문 (English / Markdown)</label>
            <textarea rows={5} style={inputStyle} value={editing.body_en} onChange={(e) => setEditing({ ...editing, body_en: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>본문 (한국어 / Markdown)</label>
            <textarea rows={5} style={inputStyle} value={editing.body_ko} onChange={(e) => setEditing({ ...editing, body_ko: e.target.value })} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>출처 (Original Source)</label>
              <input style={inputStyle} value={editing.source_name} onChange={(e) => setEditing({ ...editing, source_name: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>출처 URL</label>
              <input style={inputStyle} value={editing.source_url} onChange={(e) => setEditing({ ...editing, source_url: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>검증 상태</label>
              <select style={inputStyle} value={editing.verification_status} onChange={(e) => setEditing({ ...editing, verification_status: e.target.value as ArticleItem['verification_status'] })}>
                <option value="VERIFIED">VERIFIED</option>
                <option value="REVIEWING">REVIEWING</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              className="zavi-btn-primary"
              onClick={async () => {
                await onSave(editing);
                setEditing(null);
              }}
            >
              저장하기
            </button>
            <button type="button" className="zavi-btn-secondary" onClick={() => setEditing(null)}>
              취소
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {articles.map((art) => (
          <div key={art.slug} className="zavi-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)' }}>
                {art.section.toUpperCase()} · {art.category} · {art.status.toUpperCase()}
              </div>
              <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{art.title_en}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--zavi-warm-gray)' }}>{art.title_ko}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
              <button type="button" className="zavi-btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem' }} onClick={() => setEditing(art)}>
                수정
              </button>
              <button type="button" className="zavi-btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem', borderColor: '#EF4444', color: '#F87171' }} onClick={() => onDelete(art.slug)}>
                삭제
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OpportunitiesPanel({
  opportunities,
  onSave,
}: {
  opportunities: OpportunityItem[];
  onSave: (item: OpportunityItem) => Promise<void>;
}) {
  const [editing, setEditing] = useState<OpportunityItem | null>(null);

  const startNew = () => {
    setEditing({
      id: `opp-${Date.now()}`,
      slug: `opp-${Date.now()}`,
      title_en: '',
      title_ko: '',
      industry: 'Technology',
      country: 'Global',
      summary_en: '',
      summary_ko: '',
      source_name: 'ZAVISTONE Research Desk',
      source_url: '',
      evaluation_status: 'RESEARCHING',
      score_market_demand: 20,
      score_growth_potential: 15,
      score_monetization: 15,
      score_entry_feasibility: 10,
      score_competitive_position: 7,
      score_evidence_quality: 8,
      total_score: 75,
      visible: true,
      updated_at: new Date().toISOString(),
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
          사업 기회 & 100점 평가 관리 ({opportunities.length})
        </h2>
        <button type="button" className="zavi-btn-primary" onClick={startNew}>
          + 신규 사업 기회 등록
        </button>
      </div>

      {editing && (
        <div className="zavi-card" style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>산업 (Industry)</label>
              <input style={inputStyle} value={editing.industry} onChange={(e) => setEditing({ ...editing, industry: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>국가/지역 (Country)</label>
              <input style={inputStyle} value={editing.country} onChange={(e) => setEditing({ ...editing, country: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>평가 상태</label>
              <select style={inputStyle} value={editing.evaluation_status} onChange={(e) => setEditing({ ...editing, evaluation_status: e.target.value as OpportunityItem['evaluation_status'] })}>
                <option value="VALIDATED">VALIDATED</option>
                <option value="RESEARCHING">RESEARCHING</option>
                <option value="CANDIDATE">CANDIDATE</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (EN)</label>
              <input style={inputStyle} value={editing.title_en} onChange={(e) => setEditing({ ...editing, title_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (KO)</label>
              <input style={inputStyle} value={editing.title_ko} onChange={(e) => setEditing({ ...editing, title_ko: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>요약 (EN)</label>
              <textarea rows={2} style={inputStyle} value={editing.summary_en} onChange={(e) => setEditing({ ...editing, summary_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>요약 (KO)</label>
              <textarea rows={2} style={inputStyle} value={editing.summary_ko} onChange={(e) => setEditing({ ...editing, summary_ko: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem' }}>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>수요 (Max 25)</label>
              <input type="number" max={25} min={0} style={inputStyle} value={editing.score_market_demand} onChange={(e) => setEditing({ ...editing, score_market_demand: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>성장성 (Max 20)</label>
              <input type="number" max={20} min={0} style={inputStyle} value={editing.score_growth_potential} onChange={(e) => setEditing({ ...editing, score_growth_potential: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>수익화 (Max 20)</label>
              <input type="number" max={20} min={0} style={inputStyle} value={editing.score_monetization} onChange={(e) => setEditing({ ...editing, score_monetization: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>진입 용이성 (Max 15)</label>
              <input type="number" max={15} min={0} style={inputStyle} value={editing.score_entry_feasibility} onChange={(e) => setEditing({ ...editing, score_entry_feasibility: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>경쟁 우위 (Max 10)</label>
              <input type="number" max={10} min={0} style={inputStyle} value={editing.score_competitive_position} onChange={(e) => setEditing({ ...editing, score_competitive_position: Number(e.target.value) })} />
            </div>
            <div>
              <label style={{ fontSize: '0.7rem', color: 'var(--zavi-warm-gray)' }}>근거 품질 (Max 10)</label>
              <input type="number" max={10} min={0} style={inputStyle} value={editing.score_evidence_quality} onChange={(e) => setEditing({ ...editing, score_evidence_quality: Number(e.target.value) })} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" className="zavi-btn-primary" onClick={async () => { await onSave(editing); setEditing(null); }}>
              저장하기
            </button>
            <button type="button" className="zavi-btn-secondary" onClick={() => setEditing(null)}>취소</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {opportunities.map((opp) => (
          <div key={opp.id} className="zavi-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)' }}>
                {opp.industry} · {opp.country} · {opp.evaluation_status} ({opp.total_score}/100)
              </span>
              <div style={{ fontWeight: 600 }}>{opp.title_en}</div>
            </div>
            <button type="button" className="zavi-btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.78rem' }} onClick={() => setEditing(opp)}>
              수정
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesPanel({
  services,
  onSave,
}: {
  services: ServiceItem[];
  onSave: (item: ServiceItem) => Promise<void>;
}) {
  return (
    <div>
      <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>
        서비스 & 가격 관리 ({services.length})
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {services.map((srv) => (
          <div key={srv.id} className="zavi-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <span className="zavi-eyebrow">/{srv.slug}</span>
                <h3 style={{ margin: '0.2rem 0 0', fontSize: '1.15rem' }}>{srv.name_en}</h3>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: srv.active ? 'var(--zavi-gold)' : 'var(--zavi-warm-gray)' }}>
                <input
                  type="checkbox"
                  checked={srv.active}
                  onChange={(e) => onSave({ ...srv, active: e.target.checked })}
                />
                {srv.active ? '판매/문의 활성화 (Active)' : '비활성화 (Hidden)'}
              </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <input
                style={inputStyle}
                defaultValue={srv.price_display}
                onBlur={(e) => {
                  if (e.target.value !== srv.price_display) {
                    onSave({ ...srv, price_display: e.target.value });
                  }
                }}
              />
              <input
                style={inputStyle}
                defaultValue={srv.delivery_period}
                onBlur={(e) => {
                  if (e.target.value !== srv.delivery_period) {
                    onSave({ ...srv, delivery_period: e.target.value });
                  }
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InquiriesPanel({
  inquiries,
  subscribers,
  onUpdateInquiry,
}: {
  inquiries: ContactInquiry[];
  subscribers: NewsletterSubscriber[];
  onUpdateInquiry: (id: string, status: InquiryStatus, notes: string) => Promise<void>;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          고객 문의 & 리드 관리 ({inquiries.length})
        </h2>
        {inquiries.length === 0 ? (
          <div className="zavi-card" style={{ color: 'var(--zavi-warm-gray)' }}>
            접수된 고객 문의가 아직 없습니다.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {inquiries.map((inq) => (
              <div key={inq.id} className="zavi-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <span className="zavi-eyebrow">{inq.inquiry_type}</span>
                    <div style={{ fontWeight: 600, fontSize: '1.02rem' }}>
                      {inq.name} ({inq.email}) {inq.company ? `· ${inq.company}` : ''}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>
                      {inq.created_at.slice(0, 16).replace('T', ' ')} · {inq.country || 'N/A'}
                    </div>
                  </div>
                  <select
                    style={{ ...inputStyle, width: '160px' }}
                    value={inq.status}
                    onChange={(e) => onUpdateInquiry(inq.id, e.target.value as InquiryStatus, inq.admin_notes)}
                  >
                    <option value="New">New</option>
                    <option value="Reviewing">Reviewing</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Completed">Completed</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--zavi-ivory)' }}>{inq.message}</p>
                <input
                  style={inputStyle}
                  placeholder="관리자 메모 (입력 후 포커스 이동 시 자동 저장)"
                  defaultValue={inq.admin_notes}
                  onBlur={(e) => {
                    if (e.target.value !== inq.admin_notes) {
                      onUpdateInquiry(inq.id, inq.status, e.target.value);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>
          뉴스레터 구독자 ({subscribers.length})
        </h2>
        <div className="zavi-card">
          {subscribers.length === 0 ? (
            <span style={{ color: 'var(--zavi-warm-gray)' }}>구독자가 아직 없습니다.</span>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.86rem' }}>
              {subscribers.map((s) => (
                <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{s.email} ({s.locale.toUpperCase()})</span>
                  <span style={{ color: s.status === 'active' ? 'var(--zavi-gold)' : 'var(--zavi-warm-gray)' }}>{s.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function VenturesPanel({
  ventures,
  onSave,
}: {
  ventures: VentureItem[];
  onSave: (item: VentureItem) => Promise<void>;
}) {
  return (
    <div>
      <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>
        벤처 포트폴리오 관리 ({ventures.length})
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {ventures.map((v) => (
          <div key={v.id} className="zavi-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="zavi-eyebrow">{v.category}</span>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{v.name}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--zavi-warm-gray)' }}>{v.tagline_en}</div>
            </div>
            <select
              style={{ ...inputStyle, width: '180px' }}
              value={v.status}
              onChange={(e) => onSave({ ...v, status: e.target.value as VentureItem['status'] })}
            >
              <option value="Active">Active</option>
              <option value="In Development">In Development</option>
              <option value="Research">Research</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MediaLibraryPanel({
  media,
  onRefresh,
}: {
  media: MediaItem[];
  onRefresh: () => Promise<void>;
}) {
  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState('');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('alt_text', altText || file.name);
      const res = await fetch('/api/admin/media', { method: 'POST', body: fd });
      if (res.ok) {
        setAltText('');
        await onRefresh();
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
        미디어 라이브러리 ({media.length})
      </h2>
      <div className="zavi-card" style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <input
          style={{ ...inputStyle, width: '240px' }}
          placeholder="이미지 대체 텍스트 (Alt Text)"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
        />
        <input type="file" accept=".jpg,.jpeg,.png,.webp,.svg,.pdf" onChange={handleUpload} disabled={uploading} />
        {uploading && <span style={{ fontSize: '0.82rem', color: 'var(--zavi-gold)' }}>업로드 중...</span>}
      </div>

      <div className="bento-grid">
        {media.map((m) => (
          <div key={m.id} className="zavi-card bento-span-medium" style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)' }}>{m.mime_type}</div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem', margin: '0.3rem 0', wordBreak: 'break-all' }}>{m.filename}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)', wordBreak: 'break-all', marginBottom: '0.6rem' }}>{m.url}</div>
            <button
              type="button"
              className="zavi-btn-secondary"
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.74rem' }}
              onClick={async () => {
                await fetch(`/api/admin/media?id=${m.id}`, { method: 'DELETE' });
                await onRefresh();
              }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
