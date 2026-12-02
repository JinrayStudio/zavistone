import { NextRequest, NextResponse } from 'next/server';
import { getArticles, getOpportunities, getServices, getVentures } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();

  if (!q || q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const [articles, opportunities, ventures, services] = await Promise.all([
    getArticles(),
    getOpportunities(),
    getVentures(),
    getServices(true),
  ]);

  const results = [
    ...articles
      .filter((a) =>
        `${a.title_en} ${a.title_ko} ${a.summary_en} ${a.summary_ko} ${a.category}`.toLowerCase().includes(q)
      )
      .map((a) => ({
        type: a.section === 'without-borders' ? 'Without Borders' : 'Intelligence',
        title_en: a.title_en,
        title_ko: a.title_ko || a.title_en,
        summary_en: a.summary_en,
        summary_ko: a.summary_ko || a.summary_en,
        href: `/${a.section}/${a.slug}/`,
      })),
    ...opportunities
      .filter((o) =>
        `${o.title_en} ${o.title_ko} ${o.industry} ${o.country} ${o.summary_en}`.toLowerCase().includes(q)
      )
      .map((o) => ({
        type: 'Opportunity',
        title_en: o.title_en,
        title_ko: o.title_ko || o.title_en,
        summary_en: o.summary_en,
        summary_ko: o.summary_ko || o.summary_en,
        href: `/opportunity/`,
      })),
    ...ventures
      .filter((v) => `${v.name} ${v.category} ${v.tagline_en} ${v.tagline_ko}`.toLowerCase().includes(q))
      .map((v) => ({
        type: 'Venture',
        title_en: v.name,
        title_ko: v.name,
        summary_en: v.tagline_en,
        summary_ko: v.tagline_ko || v.tagline_en,
        href: `/ventures/${v.slug}/`,
      })),
    ...services
      .filter((s) => `${s.name_en} ${s.name_ko} ${s.description_en}`.toLowerCase().includes(q))
      .map((s) => ({
        type: 'Service',
        title_en: s.name_en,
        title_ko: s.name_ko || s.name_en,
        summary_en: s.description_en,
        summary_ko: s.description_ko || s.description_en,
        href: `/opportunity/${s.slug}/`,
      })),
  ].slice(0, 20);

  return NextResponse.json({ results });
}
