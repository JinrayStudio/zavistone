'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminModeBar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    fetch('/api/admin/status/', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => setIsAdmin(Boolean(data.authenticated)))
      .catch(() => setIsAdmin(false));
  }, [pathname]);

  if (!isAdmin || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        zIndex: 250,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.6rem 1rem',
        borderRadius: '999px',
        background: 'rgba(16, 24, 39, 0.94)',
        border: '1px solid var(--zavi-gold)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        backdropFilter: 'blur(10px)',
        fontSize: '0.78rem',
        color: 'var(--zavi-ivory)',
      }}
    >
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#34D399',
          display: 'inline-block',
        }}
      />
      <span style={{ fontWeight: 600, letterSpacing: '0.04em' }}>ADMIN MODE</span>
      <Link
        href="/admin/"
        style={{
          padding: '0.28rem 0.7rem',
          borderRadius: '999px',
          background: 'var(--zavi-gold)',
          color: 'var(--zavi-navy)',
          fontWeight: 700,
          textDecoration: 'none',
          fontSize: '0.74rem',
        }}
      >
        Control Center →
      </Link>
    </div>
  );
}
