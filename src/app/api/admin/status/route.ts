import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/admin';

export async function GET(request: NextRequest) {
  const authenticated = await verifyAuth(request);
  return NextResponse.json({ authenticated });
}
