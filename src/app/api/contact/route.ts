import { NextRequest, NextResponse } from 'next/server';
import { createInquiry } from '@/lib/db';
import { sanitizePlainText } from '@/lib/security';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = sanitizePlainText(String(body.name || ''), 150);
    const email = sanitizePlainText(String(body.email || ''), 200);
    const company = sanitizePlainText(String(body.company || ''), 200);
    const country = sanitizePlainText(String(body.country || ''), 100);
    const inquiry_type = sanitizePlainText(String(body.inquiryType || body.inquiry_type || 'General Inquiry'), 80);
    const message = sanitizePlainText(String(body.message || ''), 4000);
    const consent = Boolean(body.consent);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (!consent) {
      return NextResponse.json(
        { error: 'Privacy policy consent is required.' },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry({
      name,
      company,
      email,
      country,
      inquiry_type,
      message,
      consent,
    });

    return NextResponse.json({
      success: true,
      id: inquiry.id,
      created_at: inquiry.created_at,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to submit inquiry' },
      { status: 500 }
    );
  }
}
