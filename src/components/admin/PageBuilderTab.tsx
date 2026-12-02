'use client';

import { useState } from 'react';
import { BlockRevision, BlockType, GridSpan, PageBlock } from '@/lib/types/platform';

const BLOCK_TYPES: { type: BlockType; label: string }[] = [
  { type: 'hero', label: 'Hero Banner' },
  { type: 'opportunity_radar', label: 'Opportunity Radar' },
  { type: 'strategic_divisions', label: 'Strategic Divisions' },
  { type: 'intelligence_feed', label: 'Latest Intelligence' },
  { type: 'service_grid', label: 'Opportunity Services' },
  { type: 'without_borders', label: 'Without Borders' },
  { type: 'venture_grid', label: 'Selected Ventures' },
  { type: 'newsletter', label: 'Newsletter' },
  { type: 'adsense', label: 'AdSense Block' },
  { type: 'contact_cta', label: 'Contact CTA' },
  { type: 'banner', label: 'Custom Banner' },
  { type: 'heading', label: 'Heading Block' },
  { type: 'rich_text', label: 'Rich Text Block' },
  { type: 'divider', label: 'Divider' },
  { type: 'spacer', label: 'Spacer' },
];

export default function PageBuilderTab({
  blocks,
  revisions,
  onSaveBlocks,
  onRestoreRevision,
}: {
  blocks: PageBlock[];
  revisions: BlockRevision[];
  onSaveBlocks: (updated: PageBlock[], note: string) => Promise<void>;
  onRestoreRevision: (revisionId: string) => Promise<void>;
}) {
  const [localBlocks, setLocalBlocks] = useState<PageBlock[]>(blocks);
  const [selectedId, setSelectedId] = useState<string>(blocks[0]?.id || '');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [saving, setSaving] = useState(false);

  const selected = localBlocks.find((b) => b.id === selectedId) || localBlocks[0];

  const moveBlock = (idx: number, dir: -1 | 1) => {
    const next = [...localBlocks];
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= next.length) return;
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setLocalBlocks(next.map((b, i) => ({ ...b, sort_order: i + 1 })));
  };

  const addBlock = (type: BlockType) => {
    const now = new Date().toISOString();
    const newBlock: PageBlock = {
      id: `blk-${Date.now()}`,
      page_id: 'home',
      block_type: type,
      sort_order: localBlocks.length + 1,
      grid_span: 'full',
      visible: true,
      status: 'published',
      title_en: `New ${type} Block`,
      title_ko: `새 ${type} 블록`,
      subtitle_en: 'SECTION EYEBROW',
      subtitle_ko: '섹션 소제목',
      body_en: 'Edit this content in the right inspector panel.',
      body_ko: '우측 편집 패널에서 내용을 수정하세요.',
      cta_label_en: '',
      cta_label_ko: '',
      cta_href: '',
      style_settings: { paddingY: 'lg', align: 'left' },
      revision: 1,
      created_at: now,
      updated_at: now,
    };
    setLocalBlocks([...localBlocks, newBlock]);
    setSelectedId(newBlock.id);
  };

  const duplicateBlock = (blk: PageBlock) => {
    const copy: PageBlock = {
      ...blk,
      id: `blk-${Date.now()}`,
      title_en: `${blk.title_en} (Copy)`,
      title_ko: `${blk.title_ko} (복사)`,
      sort_order: localBlocks.length + 1,
      updated_at: new Date().toISOString(),
    };
    setLocalBlocks([...localBlocks, copy]);
    setSelectedId(copy.id);
  };

  const deleteBlock = (id: string) => {
    const filtered = localBlocks.filter((b) => b.id !== id);
    setLocalBlocks(filtered);
    if (selectedId === id) setSelectedId(filtered[0]?.id || '');
  };

  const updateSelected = (patch: Partial<PageBlock>) => {
    if (!selected) return;
    setLocalBlocks(
      localBlocks.map((b) => (b.id === selected.id ? { ...b, ...patch } : b))
    );
  };

  const handlePublish = async () => {
    setSaving(true);
    try {
      await onSaveBlocks(localBlocks, 'Published from Page Builder');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.55rem 0.75rem',
    borderRadius: '6px',
    border: '1px solid var(--zavi-border-subtle)',
    background: 'var(--zavi-navy)',
    color: 'var(--zavi-ivory)',
    fontSize: '0.86rem',
  };

  const previewWidth =
    previewDevice === 'mobile' ? '375px' : previewDevice === 'tablet' ? '768px' : '100%';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <h2 className="zavi-heading-serif" style={{ fontSize: '1.6rem', margin: 0 }}>
            Page Builder (모듈형 블록 CMS)
          </h2>
          <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
            홈페이지 블록 순서, 노출 여부, 크기(Grid Span), 다국어 문구 및 CTA를 코드 수정 없이 즉시 반영합니다.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="zavi-btn-secondary" style={{ padding: '0.45rem 0.8rem', fontSize: '0.78rem' }} onClick={() => setPreviewDevice('desktop')}>
            Desktop
          </button>
          <button type="button" className="zavi-btn-secondary" style={{ padding: '0.45rem 0.8rem', fontSize: '0.78rem' }} onClick={() => setPreviewDevice('tablet')}>
            Tablet
          </button>
          <button type="button" className="zavi-btn-secondary" style={{ padding: '0.45rem 0.8rem', fontSize: '0.78rem' }} onClick={() => setPreviewDevice('mobile')}>
            Mobile
          </button>
          <button type="button" className="zavi-btn-primary" disabled={saving} onClick={handlePublish}>
            {saving ? '저장 중...' : '저장 및 즉시 발행'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 340px', gap: '1.25rem', alignItems: 'start' }}>
        {/* Left: Block List & Library */}
        <div className="zavi-card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--zavi-gold)', marginBottom: '0.75rem' }}>
            페이지 블록 순서 ({localBlocks.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {localBlocks.map((b, i) => (
              <div
                key={b.id}
                onClick={() => setSelectedId(b.id)}
                style={{
                  padding: '0.6rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  border: selected?.id === b.id ? '1px solid var(--zavi-gold)' : '1px solid var(--zavi-border-subtle)',
                  background: selected?.id === b.id ? 'rgba(185,167,123,0.12)' : 'var(--zavi-navy)',
                  opacity: b.visible ? 1 : 0.5,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', fontWeight: 600 }}>
                  <span>{i + 1}. {b.block_type}</span>
                  <div style={{ display: 'flex', gap: '0.25rem' }} onClick={(e) => e.stopPropagation()}>
                    <button type="button" onClick={() => moveBlock(i, -1)} title="위로" style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'var(--zavi-ivory)' }}>↑</button>
                    <button type="button" onClick={() => moveBlock(i, 1)} title="아래로" style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'var(--zavi-ivory)' }}>↓</button>
                    <button type="button" onClick={() => duplicateBlock(b)} title="복제" style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'var(--zavi-gold)' }}>⧉</button>
                    <button type="button" onClick={() => deleteBlock(b.id)} title="삭제" style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#F87171' }}>✕</button>
                  </div>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)', marginTop: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {b.title_ko || b.title_en}
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--zavi-gold)', marginBottom: '0.5rem' }}>
            + 블록 라이브러리 추가
          </div>
          <select
            style={inputStyle}
            value=""
            onChange={(e) => {
              if (e.target.value) addBlock(e.target.value as BlockType);
            }}
          >
            <option value="">-- 추가할 블록 선택 --</option>
            {BLOCK_TYPES.map((bt) => (
              <option key={bt.type} value={bt.type}>{bt.label}</option>
            ))}
          </select>

          {revisions.length > 0 && (
            <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--zavi-border-subtle)', paddingTop: '1rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--zavi-gold)', marginBottom: '0.5rem' }}>
                이전 버전 (Revision History)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '160px', overflowY: 'auto' }}>
                {revisions.slice(0, 6).map((rev) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => onRestoreRevision(rev.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.45rem',
                      fontSize: '0.72rem',
                      background: 'var(--zavi-navy)',
                      border: '1px solid var(--zavi-border-subtle)',
                      color: 'var(--zavi-ivory)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    복원: {rev.created_at.slice(0, 16).replace('T', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Center: Live Layout Preview */}
        <div className="zavi-card" style={{ padding: '1rem', overflowX: 'auto' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)', marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>레이아웃 미리보기 ({previewDevice.toUpperCase()})</span>
            <a href="/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--zavi-gold)' }}>
              실제 공개 홈페이지 열기 ↗
            </a>
          </div>
          <div
            style={{
              width: previewWidth,
              margin: '0 auto',
              border: '1px solid var(--zavi-border-subtle)',
              borderRadius: '8px',
              background: 'var(--zavi-navy)',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {localBlocks
              .filter((b) => b.visible)
              .map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedId(b.id)}
                  style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    border: selected?.id === b.id ? '1px solid var(--zavi-gold)' : '1px dashed var(--zavi-border-subtle)',
                    background: 'var(--zavi-charcoal)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: 'var(--zavi-gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {b.block_type} · span:{b.grid_span} · {b.status}
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{b.title_en || '(No Title)'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--zavi-warm-gray)', marginTop: '0.2rem' }}>{b.title_ko}</div>
                </div>
              ))}
          </div>
        </div>

        {/* Right: Inspector */}
        {selected && (
          <div className="zavi-card" style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--zavi-gold)' }}>
              선택 블록 설정: {selected.block_type}
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem' }}>
              <input
                type="checkbox"
                checked={selected.visible}
                onChange={(e) => updateSelected({ visible: e.target.checked })}
              />
              공개 페이지에 노출 (Visible ON/OFF)
            </label>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div>
                <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>카드 크기 (Grid Span)</label>
                <select
                  style={inputStyle}
                  value={selected.grid_span}
                  onChange={(e) => updateSelected({ grid_span: e.target.value as GridSpan })}
                >
                  <option value="full">Full (12 Col)</option>
                  <option value="wide">Wide (8 Col)</option>
                  <option value="large">Large (6 Col)</option>
                  <option value="medium">Medium (4 Col)</option>
                  <option value="small">Small (3 Col)</option>
                  <option value="tall">Tall</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>상태 (Status)</label>
                <select
                  style={inputStyle}
                  value={selected.status}
                  onChange={(e) => updateSelected({ status: e.target.value as PageBlock['status'] })}
                >
                  <option value="published">Published (발행)</option>
                  <option value="draft">Draft (임시저장)</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (English)</label>
              <input style={inputStyle} value={selected.title_en} onChange={(e) => updateSelected({ title_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>제목 (한국어)</label>
              <input style={inputStyle} value={selected.title_ko} onChange={(e) => updateSelected({ title_ko: e.target.value })} />
            </div>

            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>소제목 / Eyebrow (EN)</label>
              <input style={inputStyle} value={selected.subtitle_en} onChange={(e) => updateSelected({ subtitle_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>소제목 / Eyebrow (KO)</label>
              <input style={inputStyle} value={selected.subtitle_ko} onChange={(e) => updateSelected({ subtitle_ko: e.target.value })} />
            </div>

            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>설명 / 본문 (EN)</label>
              <textarea rows={3} style={inputStyle} value={selected.body_en} onChange={(e) => updateSelected({ body_en: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>설명 / 본문 (KO)</label>
              <textarea rows={3} style={inputStyle} value={selected.body_ko} onChange={(e) => updateSelected({ body_ko: e.target.value })} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div>
                <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>버튼 문구 (EN)</label>
                <input style={inputStyle} value={selected.cta_label_en || ''} onChange={(e) => updateSelected({ cta_label_en: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>버튼 문구 (KO)</label>
                <input style={inputStyle} value={selected.cta_label_ko || ''} onChange={(e) => updateSelected({ cta_label_ko: e.target.value })} />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>버튼 링크 (URL)</label>
              <input style={inputStyle} value={selected.cta_href || ''} onChange={(e) => updateSelected({ cta_href: e.target.value })} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
