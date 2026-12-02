import { NextResponse } from 'next/server';
import { getSiteSettings } from '@/lib/db';

export async function GET() {
  const settings = await getSiteSettings();
  const { adsense } = settings;

  if (!adsense.enabled || !adsense.publisher_id) {
    return new NextResponse('# AdSense is not currently enabled on ZAVISTONE.\n', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const pubId = adsense.publisher_id.replace(/^ca-/, '');
  const content =
    adsense.ads_txt_content.trim() ||
    `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;

  return new NextResponse(content, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
