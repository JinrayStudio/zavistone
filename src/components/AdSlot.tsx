'use client';

import { useEffect } from 'react';
import { AdSenseConfig } from '@/lib/types/platform';

interface AdSlotProps {
  adsense?: AdSenseConfig;
  placementId: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({ adsense, placementId }: AdSlotProps) {
  const placement = adsense?.placements?.find((p) => p.id === placementId);
  const isValid =
    Boolean(adsense?.enabled) &&
    Boolean(adsense?.publisher_id?.trim()) &&
    Boolean(placement?.enabled) &&
    Boolean(placement?.slot_id?.trim());

  useEffect(() => {
    if (!isValid) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Adblocker or script not yet ready — fail silently without breaking layout
    }
  }, [isValid]);

  if (!isValid || !adsense || !placement) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      style={{
        margin: '2rem auto',
        padding: '1rem',
        border: '1px solid var(--zavi-border-subtle)',
        borderRadius: '8px',
        background: 'rgba(23, 25, 29, 0.5)',
        textAlign: 'center',
        minHeight: '90px',
      }}
    >
      <div
        style={{
          fontSize: '0.65rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--zavi-warm-gray)',
          marginBottom: '0.5rem',
        }}
      >
        Advertisement
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adsense.publisher_id}
        data-ad-slot={placement.slot_id}
        data-ad-format={placement.format || 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
