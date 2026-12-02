import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/security';
import { readDb, writeDb, recordAuditLog, PlatformDatabase } from '@/lib/db';

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const db = readDb();
  return new NextResponse(JSON.stringify(db, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="zavistone-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const incoming = (await request.json()) as Partial<PlatformDatabase>;
    if (!incoming.settings || !Array.isArray(incoming.blocks)) {
      return NextResponse.json({ error: 'Invalid backup JSON structure' }, { status: 400 });
    }
    const current = readDb();
    const merged: PlatformDatabase = {
      ...current,
      ...incoming,
    };
    writeDb(merged);
    await recordAuditLog('RESTORE_BACKUP', 'database', 'Restored platform database from JSON backup');
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Restore failed' },
      { status: 500 }
    );
  }
}
