import { NextRequest, NextResponse } from 'next/server';
import { subscribeNewsletter, unsubscribeNewsletter } from '@/lib/db';
import { sanitizePlainText } from '@/lib/security';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = sanitizePlainText(String(body.email || ''), 255).toLowerCase();
    const locale = body.locale === 'ko' ? 'ko' : 'en';
    const consent = Boolean(body.consent);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email is required.' }, { status: 400 });
    }
    if (!consent) {
      return NextResponse.json({ error: 'Consent is required to subscribe.' }, { status: 400 });
    }

    const sub = await subscribeNewsletter(email, locale);
    return NextResponse.json({ success: true, subscriber: sub });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Subscription failed' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = sanitizePlainText(String(searchParams.get('email') || ''), 255).toLowerCase();
    if (!email) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }
    const ok = await unsubscribeNewsletter(email);
    return NextResponse.json({ success: ok });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unsubscribe failed' },
      { status: 500 }
    );
  }
}
