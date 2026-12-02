import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  PageBlock,
  BlockRevision,
  ArticleItem,
  OpportunityItem,
  VentureItem,
  ServiceItem,
  ContactInquiry,
  NewsletterSubscriber,
  MediaItem,
  IntelligenceSource,
  SiteSettings,
  AuditLog,
  InquiryStatus,
} from './types/platform';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_HOME_BLOCKS,
  DEFAULT_SERVICES,
  DEFAULT_VENTURES,
  DEFAULT_OPPORTUNITIES,
  DEFAULT_WITHOUT_BORDERS_ARTICLES,
  DEFAULT_INTELLIGENCE_SOURCES,
} from './seed-data';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';
import { getAllPosts } from './posts';

export interface PlatformDatabase {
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
  audit_logs: AuditLog[];
}

function getDbFilePath(): string {
  const localDir = path.join(process.cwd(), 'data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, 'zavistone-db.json');
  } catch {
    // Serverless read-only fallback (e.g., Vercel /tmp)
    return path.join('/tmp', 'zavistone-db.json');
  }
}

function buildInitialDb(): PlatformDatabase {
  // Import existing MDX posts into intelligence articles seamlessly
  const mdxPosts = getAllPosts();
  const mdxArticles: ArticleItem[] = mdxPosts.map((p, idx) => ({
    id: `mdx-${idx}-${p.slug}`,
    slug: p.slug,
    section: 'intelligence',
    category: p.category || 'Global Markets',
    tags: p.tags || [],
    title_en: p.title,
    title_ko: p.title,
    summary_en: p.summary || p.executiveSummary || '',
    summary_ko: p.summary || p.executiveSummary || '',
    body_en: p.body || '',
    body_ko: p.body || '',
    featured_image: p.featured_image || '/hero-bg.jpg',
    author: p.author || 'ZAVISTONE Research',
    source_name: p.reference || 'ZAVISTONE Research',
    source_url: p.source_urls?.[0] || '',
    verification_status: 'VERIFIED',
    status: 'published',
    seo_title: p.seo_title || `${p.title} | ZAVISTONE`,
    seo_description: p.seo_description || p.summary || '',
    published_at: p.published_at || new Date().toISOString(),
    updated_at: p.updated_at || new Date().toISOString(),
  }));

  return {
    settings: DEFAULT_SITE_SETTINGS,
    blocks: DEFAULT_HOME_BLOCKS,
    revisions: [],
    articles: [...mdxArticles, ...DEFAULT_WITHOUT_BORDERS_ARTICLES],
    opportunities: DEFAULT_OPPORTUNITIES,
    ventures: DEFAULT_VENTURES,
    services: DEFAULT_SERVICES,
    inquiries: [],
    subscribers: [],
    media: [
      {
        id: 'media-logo',
        filename: 'logo.png',
        url: '/logo.png',
        mime_type: 'image/png',
        size_bytes: 0,
        folder: 'brand',
        alt_text: 'ZAVISTONE Logo',
        caption: 'Primary Brand Mark',
        created_at: new Date().toISOString(),
      },
      {
        id: 'media-hero',
        filename: 'hero-bg.jpg',
        url: '/hero-bg.jpg',
        mime_type: 'image/jpeg',
        size_bytes: 0,
        folder: 'editorial',
        alt_text: 'ZAVISTONE Editorial Background',
        caption: 'Hero Architectural Visual',
        created_at: new Date().toISOString(),
      },
    ],
    sources: DEFAULT_INTELLIGENCE_SOURCES,
    audit_logs: [],
  };
}

let memoryCache: PlatformDatabase | null = null;

export function readDb(): PlatformDatabase {
  const filePath = getDbFilePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PlatformDatabase>;
      const initial = buildInitialDb();
      const db: PlatformDatabase = {
        settings: { ...initial.settings, ...(parsed.settings || {}) },
        blocks: Array.isArray(parsed.blocks) && parsed.blocks.length > 0 ? parsed.blocks : initial.blocks,
        revisions: Array.isArray(parsed.revisions) ? parsed.revisions : [],
        articles: Array.isArray(parsed.articles) && parsed.articles.length > 0 ? parsed.articles : initial.articles,
        opportunities: Array.isArray(parsed.opportunities) && parsed.opportunities.length > 0 ? parsed.opportunities : initial.opportunities,
        ventures: Array.isArray(parsed.ventures) && parsed.ventures.length > 0 ? parsed.ventures : initial.ventures,
        services: Array.isArray(parsed.services) && parsed.services.length > 0 ? parsed.services : initial.services,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
        media: Array.isArray(parsed.media) && parsed.media.length > 0 ? parsed.media : initial.media,
        sources: Array.isArray(parsed.sources) && parsed.sources.length > 0 ? parsed.sources : initial.sources,
        audit_logs: Array.isArray(parsed.audit_logs) ? parsed.audit_logs : [],
      };
      memoryCache = db;
      return db;
    }
  } catch (err) {
    console.warn('[DB Read Fallback]', err);
  }

  if (memoryCache) return memoryCache;
  const fresh = buildInitialDb();
  writeDb(fresh);
  return fresh;
}

export function writeDb(db: PlatformDatabase): void {
  memoryCache = db;
  const filePath = getDbFilePath();
  try {
    fs.writeFileSync(filePath, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.warn('[DB Write Warning]', err);
  }
}

export function getStorageMode(): { mode: 'supabase' | 'local-json'; supabaseConfigured: boolean } {
  const configured = isSupabaseConfigured();
  return {
    mode: configured ? 'supabase' : 'local-json',
    supabaseConfigured: configured,
  };
}

export async function recordAuditLog(action: string, target: string, details: string, actor = 'admin') {
  const db = readDb();
  const entry: AuditLog = {
    id: crypto.randomUUID(),
    actor,
    action,
    target,
    details,
    created_at: new Date().toISOString(),
  };
  db.audit_logs = [entry, ...db.audit_logs].slice(0, 200);
  writeDb(db);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('audit_logs').insert([entry]);
    } catch {
      // Safe fallback already saved
    }
  }
}

// ================================================
// Public & Admin Repository Accessors
// ================================================

export async function getSiteSettings(): Promise<SiteSettings> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data } = await client.from('site_settings').select('value').eq('key', 'main').single();
      if (data?.value) return { ...DEFAULT_SITE_SETTINGS, ...data.value };
    } catch {
      // fallback
    }
  }
  return readDb().settings;
}

export async function saveSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  const db = readDb();
  db.settings = settings;
  writeDb(db);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('site_settings').upsert({ key: 'main', value: settings, updated_at: new Date().toISOString() });
    } catch {
      // fallback
    }
  }
  await recordAuditLog('UPDATE_SITE_SETTINGS', 'site_settings', 'Updated site/design/adsense/menu settings');
  return settings;
}

export async function getPageBlocks(pageId = 'home', includeHidden = false): Promise<PageBlock[]> {
  const client = getSupabaseClient();
  let blocks: PageBlock[] | null = null;

  if (client) {
    try {
      const { data, error } = await client
        .from('page_blocks')
        .select('*')
        .eq('page_id', pageId)
        .order('sort_order', { ascending: true });
      if (!error && data && data.length > 0) {
        blocks = data as PageBlock[];
      }
    } catch {
      // fallback
    }
  }

  if (!blocks) {
    blocks = readDb()
      .blocks.filter((b) => b.page_id === pageId)
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  if (includeHidden) return blocks;
  return blocks.filter((b) => b.visible && b.status === 'published');
}

export async function savePageBlocks(pageId: string, blocks: PageBlock[], note = 'Manual save'): Promise<PageBlock[]> {
  const db = readDb();
  const prevBlocks = db.blocks.filter((b) => b.page_id === pageId);

  if (prevBlocks.length > 0) {
    const rev: BlockRevision = {
      id: crypto.randomUUID(),
      page_id: pageId,
      snapshot: prevBlocks,
      note,
      created_at: new Date().toISOString(),
    };
    db.revisions = [rev, ...db.revisions].slice(0, 30);
  }

  const normalized = blocks.map((b, i) => ({
    ...b,
    page_id: pageId,
    sort_order: i + 1,
    updated_at: new Date().toISOString(),
  }));

  db.blocks = [...db.blocks.filter((b) => b.page_id !== pageId), ...normalized];
  writeDb(db);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('page_blocks').delete().eq('page_id', pageId);
      if (normalized.length > 0) {
        await client.from('page_blocks').insert(normalized);
      }
    } catch {
      // fallback
    }
  }

  await recordAuditLog('SAVE_PAGE_BLOCKS', pageId, `Saved ${normalized.length} blocks (${note})`);
  return normalized;
}

export async function getBlockRevisions(pageId = 'home'): Promise<BlockRevision[]> {
  return readDb().revisions.filter((r) => r.page_id === pageId);
}

export async function getArticles(section?: 'intelligence' | 'without-borders', includeUnpublished = false): Promise<ArticleItem[]> {
  const db = readDb();
  let list = db.articles;
  if (section) list = list.filter((a) => a.section === section);
  if (!includeUnpublished) {
    const now = Date.now();
    list = list.filter(
      (a) =>
        a.status === 'published' ||
        (a.status === 'scheduled' && a.scheduled_at && new Date(a.scheduled_at).getTime() <= now)
    );
  }
  return [...list].sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
}

export async function getArticleBySlug(slug: string): Promise<ArticleItem | null> {
  const db = readDb();
  return db.articles.find((a) => a.slug === slug) || null;
}

export async function upsertArticle(article: ArticleItem): Promise<ArticleItem> {
  const db = readDb();
  const idx = db.articles.findIndex((a) => a.slug === article.slug || a.id === article.id);
  const updated = { ...article, updated_at: new Date().toISOString() };
  if (idx >= 0) db.articles[idx] = updated;
  else db.articles.unshift(updated);
  writeDb(db);
  await recordAuditLog('UPSERT_ARTICLE', updated.slug, `Section: ${updated.section}, Status: ${updated.status}`);
  return updated;
}

export async function deleteArticle(slug: string): Promise<boolean> {
  const db = readDb();
  const before = db.articles.length;
  db.articles = db.articles.filter((a) => a.slug !== slug);
  writeDb(db);
  await recordAuditLog('DELETE_ARTICLE', slug, 'Deleted article');
  return db.articles.length < before;
}

export async function getOpportunities(includeHidden = false): Promise<OpportunityItem[]> {
  const list = readDb().opportunities;
  return includeHidden ? list : list.filter((o) => o.visible);
}

export async function upsertOpportunity(item: OpportunityItem): Promise<OpportunityItem> {
  const db = readDb();
  const total_score =
    Math.min(25, Math.max(0, item.score_market_demand)) +
    Math.min(20, Math.max(0, item.score_growth_potential)) +
    Math.min(20, Math.max(0, item.score_monetization)) +
    Math.min(15, Math.max(0, item.score_entry_feasibility)) +
    Math.min(10, Math.max(0, item.score_competitive_position)) +
    Math.min(10, Math.max(0, item.score_evidence_quality));

  const updated = { ...item, total_score, updated_at: new Date().toISOString() };
  const idx = db.opportunities.findIndex((o) => o.id === updated.id || o.slug === updated.slug);
  if (idx >= 0) db.opportunities[idx] = updated;
  else db.opportunities.unshift(updated);
  writeDb(db);
  await recordAuditLog('UPSERT_OPPORTUNITY', updated.slug, `Total score: ${total_score}`);
  return updated;
}

export async function getVentures(includeHidden = false): Promise<VentureItem[]> {
  const list = readDb().ventures.sort((a, b) => a.sort_order - b.sort_order);
  return includeHidden ? list : list.filter((v) => v.visible);
}

export async function upsertVenture(item: VentureItem): Promise<VentureItem> {
  const db = readDb();
  const updated = { ...item, updated_at: new Date().toISOString() };
  const idx = db.ventures.findIndex((v) => v.id === updated.id || v.slug === updated.slug);
  if (idx >= 0) db.ventures[idx] = updated;
  else db.ventures.push(updated);
  writeDb(db);
  await recordAuditLog('UPSERT_VENTURE', updated.slug, `Status: ${updated.status}`);
  return updated;
}

export async function getServices(onlyActive = false): Promise<ServiceItem[]> {
  const list = readDb().services.sort((a, b) => a.sort_order - b.sort_order);
  return onlyActive ? list.filter((s) => s.active) : list;
}

export async function upsertService(item: ServiceItem): Promise<ServiceItem> {
  const db = readDb();
  const updated = { ...item, updated_at: new Date().toISOString() };
  const idx = db.services.findIndex((s) => s.id === updated.id || s.slug === updated.slug);
  if (idx >= 0) db.services[idx] = updated;
  else db.services.push(updated);
  writeDb(db);
  await recordAuditLog('UPSERT_SERVICE', updated.slug, `Active: ${updated.active}, Price: ${updated.price_display}`);
  return updated;
}

export async function createInquiry(
  payload: Omit<ContactInquiry, 'id' | 'status' | 'admin_notes' | 'created_at' | 'updated_at'>
): Promise<ContactInquiry> {
  const db = readDb();
  const now = new Date().toISOString();
  const entry: ContactInquiry = {
    ...payload,
    id: crypto.randomUUID(),
    status: 'New',
    admin_notes: '',
    created_at: now,
    updated_at: now,
  };
  db.inquiries.unshift(entry);
  writeDb(db);

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('contact_inquiries').insert([entry]);
    } catch {
      // fallback saved
    }
  }
  return entry;
}

export async function getInquiries(): Promise<ContactInquiry[]> {
  return readDb().inquiries;
}

export async function updateInquiry(id: string, status: InquiryStatus, admin_notes: string): Promise<ContactInquiry | null> {
  const db = readDb();
  const item = db.inquiries.find((i) => i.id === id);
  if (!item) return null;
  item.status = status;
  item.admin_notes = admin_notes;
  item.updated_at = new Date().toISOString();
  writeDb(db);
  await recordAuditLog('UPDATE_INQUIRY', id, `Status -> ${status}`);
  return item;
}

export async function subscribeNewsletter(email: string, locale: 'en' | 'ko' = 'en'): Promise<NewsletterSubscriber> {
  const db = readDb();
  const existing = db.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    existing.status = 'active';
    existing.locale = locale;
    writeDb(db);
    return existing;
  }
  const entry: NewsletterSubscriber = {
    id: crypto.randomUUID(),
    email,
    locale,
    consent: true,
    status: 'active',
    created_at: new Date().toISOString(),
  };
  db.subscribers.unshift(entry);
  writeDb(db);
  return entry;
}

export async function unsubscribeNewsletter(email: string): Promise<boolean> {
  const db = readDb();
  const existing = db.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (!existing) return false;
  existing.status = 'unsubscribed';
  writeDb(db);
  return true;
}

export async function getSubscribers(): Promise<NewsletterSubscriber[]> {
  return readDb().subscribers;
}

export async function getMediaItems(): Promise<MediaItem[]> {
  return readDb().media;
}

export async function addMediaItem(item: MediaItem): Promise<MediaItem> {
  const db = readDb();
  db.media.unshift(item);
  writeDb(db);
  await recordAuditLog('ADD_MEDIA', item.filename, item.url);
  return item;
}

export async function deleteMediaItem(id: string): Promise<boolean> {
  const db = readDb();
  const before = db.media.length;
  db.media = db.media.filter((m) => m.id !== id);
  writeDb(db);
  await recordAuditLog('DELETE_MEDIA', id, 'Deleted media record');
  return db.media.length < before;
}

export async function getIntelligenceSources(): Promise<IntelligenceSource[]> {
  return readDb().sources;
}

export async function upsertIntelligenceSource(source: IntelligenceSource): Promise<IntelligenceSource> {
  const db = readDb();
  const idx = db.sources.findIndex((s) => s.id === source.id || s.url === source.url);
  if (idx >= 0) db.sources[idx] = source;
  else db.sources.push(source);
  writeDb(db);
  await recordAuditLog('UPSERT_SOURCE', source.name, `Active: ${source.active}`);
  return source;
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  return readDb().audit_logs;
}
