import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { requireAdmin, sanitizeSvg } from '@/lib/security';
import { addMediaItem, deleteMediaItem, getMediaItems } from '@/lib/db';

const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
]);

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;
  const media = await getMediaItems();
  return NextResponse.json({ media });
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const altText = String(formData.get('alt_text') || '').slice(0, 250);
    const caption = String(formData.get('caption') || '').slice(0, 300);
    const folder = String(formData.get('folder') || 'general').replace(/[^a-zA-Z0-9_-]/g, '');

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Allowed: JPG, PNG, WebP, SVG, PDF' },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File exceeds 5MB limit' }, { status: 400 });
    }

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    let buffer: Buffer = Buffer.from(await file.arrayBuffer());

    if (file.type === 'image/svg+xml') {
      const sanitized = sanitizeSvg(buffer.toString('utf8'));
      buffer = Buffer.from(sanitized, 'utf8');
    }

    let publicUrl = '';
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(path.join(uploadDir, safeName), buffer);
      publicUrl = `/uploads/${safeName}`;
    } catch {
      // Fallback to Data URL on read-only serverless filesystem
      const base64 = buffer.toString('base64');
      publicUrl = `data:${file.type};base64,${base64}`;
    }

    const item = await addMediaItem({
      id: crypto.randomUUID(),
      filename: safeName,
      url: publicUrl,
      mime_type: file.type,
      size_bytes: buffer.length,
      folder: folder || 'general',
      alt_text: altText || file.name,
      caption,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, item });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Upload failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing media id' }, { status: 400 });

  const ok = await deleteMediaItem(id);
  return NextResponse.json({ success: ok });
}
