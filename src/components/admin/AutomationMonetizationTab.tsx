'use client';

import { useState } from 'react';
import {
  AuditLog,
  IntelligenceSource,
  SiteSettings,
} from '@/lib/types/platform';
import { AutomationLog, SignalItem } from '@/lib/types/content';

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.6rem 0.8rem',
  borderRadius: '6px',
  border: '1px solid var(--zavi-border-subtle)',
  background: 'var(--zavi-navy)',
  color: 'var(--zavi-ivory)',
  fontSize: '0.86rem',
};

export function IntelligenceAutomationPanel({
  sources,
  signals,
  automationLogs,
  onSaveSource,
  onRefresh,
}: {
  sources: IntelligenceSource[];
  signals: SignalItem[];
  automationLogs: AutomationLog[];
  onSaveSource: (src: IntelligenceSource) => Promise<void>;
  onRefresh: () => Promise<void>;
}) {
  const [scanning, setScanning] = useState(false);
  const [scanMsg, setScanMsg] = useState('');
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const runScan = async () => {
    setScanning(true);
    setScanMsg('');
    try {
      const res = await fetch('/api/admin/signals/scan', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setScanMsg(`수집 완료: 신규 ${data.added || 0}건, 전체 ${data.total || 0}건`);
        await onRefresh();
      } else {
        setScanMsg(data.error || '스캔 실패');
      }
    } finally {
      setScanning(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="zavi-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="zavi-eyebrow">GLOBAL SIGNAL RADAR</span>
            <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: '0.3rem 0 0' }}>
              정보 수집 및 100점 스코어링 엔진
            </h2>
            <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.84rem', margin: '0.3rem 0 0' }}>
              활성화된 RSS/공식 소스를 수집하고 중복 제거 후 100점 기준으로 평가합니다. (수동 실행)
            </p>
          </div>
          <button type="button" className="zavi-btn-primary" disabled={scanning} onClick={runScan}>
            {scanning ? '수집 및 분석 중...' : '수동 스캔 즉시 실행 →'}
          </button>
        </div>
        {scanMsg && <p style={{ color: 'var(--zavi-gold)', fontSize: '0.86rem', marginTop: '0.85rem' }}>{scanMsg}</p>}
      </div>

      <div>
        <h3 className="zavi-heading-serif" style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
          데이터 소스 관리 ({sources.length})
        </h3>
        <div className="zavi-card" style={{ marginBottom: '1rem', display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <input
            style={{ ...inputStyle, flex: '1 1 200px' }}
            placeholder="소스 이름 (예: Economist)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            style={{ ...inputStyle, flex: '2 1 300px' }}
            placeholder="RSS URL"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
          />
          <button
            type="button"
            className="zavi-btn-secondary"
            onClick={async () => {
              if (!newName || !newUrl) return;
              await onSaveSource({
                id: `src-${Date.now()}`,
                name: newName,
                url: newUrl,
                source_type: 'RSS',
                trust_level: 'Tier 2',
                category: 'Global Markets',
                country: 'Global',
                language: 'en',
                active: true,
              });
              setNewName('');
              setNewUrl('');
            }}
          >
            + 소스 추가
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {sources.map((s) => (
            <div key={s.id} className="zavi-card" style={{ padding: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name} ({s.trust_level})</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>{s.url}</div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                <input
                  type="checkbox"
                  checked={s.active}
                  onChange={(e) => onSaveSource({ ...s, active: e.target.checked })}
                />
                {s.active ? '활성' : '중지'}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="zavi-heading-serif" style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
          수집된 시그널 ({signals.length})
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {signals.slice(0, 10).map((sig, idx) => (
            <div key={sig.dedupe_key || idx} className="zavi-card" style={{ padding: '0.85rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--zavi-gold)' }}>
                {sig.source_name} · Score {sig.total_score}/100 · {sig.status}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: '0.2rem' }}>{sig.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="zavi-heading-serif" style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>
          자동화 실행 로그 ({automationLogs.length})
        </h3>
        <div className="zavi-card" style={{ maxHeight: '220px', overflowY: 'auto', fontSize: '0.8rem' }}>
          {automationLogs.slice(0, 15).map((log, i) => (
            <div key={log.id || i} style={{ padding: '0.35rem 0', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <span style={{ color: 'var(--zavi-gold)' }}>[{log.status}]</span> {log.action} — {log.message}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdSenseSettingsPanel({
  settings,
  onSaveSettings,
}: {
  settings: SiteSettings;
  onSaveSettings: (next: SiteSettings) => Promise<void>;
}) {
  const [local, setLocal] = useState<SiteSettings>(settings);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
          Google AdSense 수익화 관리
        </h2>
        <p style={{ color: 'var(--zavi-warm-gray)', fontSize: '0.85rem', margin: '0.3rem 0 0' }}>
          AdSense를 비활성화하면 공개 페이지에 광고 스크립트와 빈 공간이 전혀 표시되지 않습니다.
        </p>
      </div>

      <div className="zavi-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={local.adsense.enabled}
            onChange={(e) =>
              setLocal({ ...local, adsense: { ...local.adsense, enabled: e.target.checked } })
            }
          />
          Google AdSense 전체 활성화
        </label>

        <div>
          <label style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>Publisher ID (예: ca-pub-1234567890123456)</label>
          <input
            style={inputStyle}
            value={local.adsense.publisher_id}
            onChange={(e) =>
              setLocal({ ...local, adsense: { ...local.adsense, publisher_id: e.target.value } })
            }
          />
        </div>

        <div>
          <label style={{ fontSize: '0.75rem', color: 'var(--zavi-warm-gray)' }}>ads.txt 사용자 정의 내용 (/ads.txt 자동 반영)</label>
          <textarea
            rows={2}
            style={inputStyle}
            placeholder="google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0"
            value={local.adsense.ads_txt_content}
            onChange={(e) =>
              setLocal({ ...local, adsense: { ...local.adsense, ads_txt_content: e.target.value } })
            }
          />
        </div>

        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.5rem' }}>페이지별 광고 슬롯 설정</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {local.adsense.placements.map((pl, idx) => (
              <div key={pl.id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr auto', gap: '0.6rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem' }}>{pl.name} ({pl.page})</span>
                <input
                  style={inputStyle}
                  placeholder="Slot ID"
                  value={pl.slot_id}
                  onChange={(e) => {
                    const nextPlacements = [...local.adsense.placements];
                    nextPlacements[idx] = { ...pl, slot_id: e.target.value };
                    setLocal({ ...local, adsense: { ...local.adsense, placements: nextPlacements } });
                  }}
                />
                <label style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <input
                    type="checkbox"
                    checked={pl.enabled}
                    onChange={(e) => {
                      const nextPlacements = [...local.adsense.placements];
                      nextPlacements[idx] = { ...pl, enabled: e.target.checked };
                      setLocal({ ...local, adsense: { ...local.adsense, placements: nextPlacements } });
                    }}
                  />
                  ON
                </label>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="zavi-btn-primary" style={{ alignSelf: 'flex-start' }} onClick={() => onSaveSettings(local)}>
          AdSense 설정 저장
        </button>
      </div>
    </div>
  );
}

export function DesignSeoBackupPanel({
  settings,
  auditLogs,
  onSaveSettings,
  onRefresh,
}: {
  settings: SiteSettings;
  auditLogs: AuditLog[];
  onSaveSettings: (next: SiteSettings) => Promise<void>;
  onRefresh: () => Promise<void>;
}) {
  const [local, setLocal] = useState<SiteSettings>(settings);
  const [restoreMsg, setRestoreMsg] = useState('');

  const handleRestore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = await fetch('/api/admin/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: text,
      });
      if (res.ok) {
        setRestoreMsg('백업 파일에서 데이터베이스가 성공적으로 복원되었습니다.');
        await onRefresh();
      } else {
        setRestoreMsg('복원 실패: 올바른 백업 JSON 파일이 아닙니다.');
      }
    } catch {
      setRestoreMsg('복원 중 오류가 발생했습니다.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="zavi-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 className="zavi-heading-serif" style={{ fontSize: '1.4rem', margin: 0 }}>
          브랜드 컬러 & SEO 설정
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>Primary (Navy)</label>
            <input style={inputStyle} value={local.design.primaryColor} onChange={(e) => setLocal({ ...local, design: { ...local.design, primaryColor: e.target.value } })} />
          </div>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>Secondary (Charcoal)</label>
            <input style={inputStyle} value={local.design.secondaryColor} onChange={(e) => setLocal({ ...local, design: { ...local.design, secondaryColor: e.target.value } })} />
          </div>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>Light Bg (Ivory)</label>
            <input style={inputStyle} value={local.design.lightBgColor} onChange={(e) => setLocal({ ...local, design: { ...local.design, lightBgColor: e.target.value } })} />
          </div>
          <div>
            <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>Accent (Muted Gold)</label>
            <input style={inputStyle} value={local.design.accentColor} onChange={(e) => setLocal({ ...local, design: { ...local.design, accentColor: e.target.value } })} />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>SEO Site Title</label>
          <input style={inputStyle} value={local.seo.siteTitle} onChange={(e) => setLocal({ ...local, seo: { ...local.seo, siteTitle: e.target.value } })} />
        </div>
        <div>
          <label style={{ fontSize: '0.72rem', color: 'var(--zavi-warm-gray)' }}>SEO Meta Description</label>
          <textarea rows={2} style={inputStyle} value={local.seo.siteDescription} onChange={(e) => setLocal({ ...local, seo: { ...local.seo, siteDescription: e.target.value } })} />
        </div>

        <button type="button" className="zavi-btn-primary" style={{ alignSelf: 'flex-start' }} onClick={() => onSaveSettings(local)}>
          디자인 & SEO 저장
        </button>
      </div>

      <div className="zavi-card">
        <h3 className="zavi-heading-serif" style={{ fontSize: '1.3rem', marginTop: 0 }}>
          데이터베이스 백업 & 복원 (Backup & Restore)
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <a href="/api/admin/backup" className="zavi-btn-primary" download>
            전체 DB JSON 백업 다운로드
          </a>
          <label className="zavi-btn-secondary" style={{ cursor: 'pointer' }}>
            백업 JSON 복원 업로드
            <input type="file" accept=".json" style={{ display: 'none' }} onChange={handleRestore} />
          </label>
        </div>
        {restoreMsg && <p style={{ color: 'var(--zavi-gold)', fontSize: '0.86rem', marginTop: '0.75rem' }}>{restoreMsg}</p>}
      </div>

      <div className="zavi-card">
        <h3 className="zavi-heading-serif" style={{ fontSize: '1.3rem', marginTop: 0 }}>
          보안 감사 로그 (Audit Logs · {auditLogs.length})
        </h3>
        <div style={{ maxHeight: '220px', overflowY: 'auto', fontSize: '0.8rem' }}>
          {auditLogs.slice(0, 20).map((a) => (
            <div key={a.id} style={{ padding: '0.35rem 0', borderBottom: '1px solid var(--zavi-border-subtle)' }}>
              <span style={{ color: 'var(--zavi-gold)' }}>{a.created_at.slice(0, 19).replace('T', ' ')}</span> · <strong>{a.action}</strong> ({a.target}) — {a.details}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
