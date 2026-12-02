import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/security';
import {
  getStorageMode,
  getSiteSettings,
  saveSiteSettings,
  getPageBlocks,
  savePageBlocks,
  getBlockRevisions,
  getArticles,
  upsertArticle,
  deleteArticle,
  getOpportunities,
  upsertOpportunity,
  getVentures,
  upsertVenture,
  getServices,
  upsertService,
  getInquiries,
  updateInquiry,
  getSubscribers,
  getMediaItems,
  getIntelligenceSources,
  upsertIntelligenceSource,
  getAuditLogs,
  recordAuditLog,
} from '@/lib/db';
import { getSignals } from '@/lib/signals';
import { getAutomationLogs } from '@/lib/logger';

function revalidatePublicRoutes() {
  try {
    revalidatePath('/');
    revalidatePath('/opportunity');
    revalidatePath('/intelligence');
    revalidatePath('/without-borders');
    revalidatePath('/ventures');
    revalidatePath('/about');
    revalidatePath('/contact');
    revalidatePath('/ads.txt');
  } catch {
    // Safe ignore in non-request contexts
  }
}

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const [
    settings,
    blocks,
    revisions,
    articles,
    opportunities,
    ventures,
    services,
    inquiries,
    subscribers,
    media,
    sources,
    signals,
    auditLogs,
    automationLogs,
  ] = await Promise.all([
    getSiteSettings(),
    getPageBlocks('home', true),
    getBlockRevisions('home'),
    getArticles(undefined, true),
    getOpportunities(true),
    getVentures(true),
    getServices(false),
    getInquiries(),
    getSubscribers(),
    getMediaItems(),
    getIntelligenceSources(),
    getSignals(undefined, 50),
    getAuditLogs(),
    getAutomationLogs(),
  ]);

  return NextResponse.json({
    storage: getStorageMode(),
    settings,
    blocks,
    revisions,
    articles,
    opportunities,
    ventures,
    services,
    inquiries,
    subscribers,
    media,
    sources,
    signals,
    auditLogs,
    automationLogs,
  });
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const { resource, payload, note } = body;

    switch (resource) {
      case 'settings': {
        const saved = await saveSiteSettings(payload);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'blocks': {
        const saved = await savePageBlocks(payload.pageId || 'home', payload.blocks || [], note || 'Page Builder update');
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'restore_revision': {
        const revisions = await getBlockRevisions(payload.pageId || 'home');
        const target = revisions.find((r) => r.id === payload.revisionId);
        if (!target) {
          return NextResponse.json({ error: 'Revision not found' }, { status: 404 });
        }
        const saved = await savePageBlocks(payload.pageId || 'home', target.snapshot, `Restored revision ${target.id.slice(0, 8)}`);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'article': {
        const saved = await upsertArticle(payload);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'opportunity': {
        const saved = await upsertOpportunity(payload);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'venture': {
        const saved = await upsertVenture(payload);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'service': {
        const saved = await upsertService(payload);
        revalidatePublicRoutes();
        return NextResponse.json({ success: true, data: saved });
      }
      case 'inquiry': {
        const saved = await updateInquiry(payload.id, payload.status, payload.admin_notes || '');
        if (!saved) return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
        return NextResponse.json({ success: true, data: saved });
      }
      case 'source': {
        const saved = await upsertIntelligenceSource(payload);
        return NextResponse.json({ success: true, data: saved });
      }
      default:
        return NextResponse.json({ error: `Unknown resource: ${resource}` }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Operation failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const { searchParams } = new URL(request.url);
  const resource = searchParams.get('resource');
  const id = searchParams.get('id');

  if (!resource || !id) {
    return NextResponse.json({ error: 'Missing resource or id' }, { status: 400 });
  }

  if (resource === 'article') {
    const ok = await deleteArticle(id);
    revalidatePublicRoutes();
    return NextResponse.json({ success: ok });
  }

  await recordAuditLog('DELETE_UNSUPPORTED', resource, `Attempted delete ${id}`);
  return NextResponse.json({ error: 'Unsupported delete resource' }, { status: 400 });
}
