import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/admin';
import { getSignals, updateSignalStatus } from '@/lib/signals';
import { SignalStatus } from '@/lib/types/content';

// GET: Fetch all signals for admin
export async function GET(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const signals = await getSignals(undefined, 100);
        return NextResponse.json({ signals });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to fetch signals' },
            { status: 500 }
        );
    }
}

// PATCH: Update signal status (selected, ignored, reviewed, new)
export async function PATCH(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { dedupe_key, status } = await request.json();
        if (!dedupe_key || !status) {
            return NextResponse.json({ error: 'dedupe_key and status are required' }, { status: 400 });
        }

        const success = await updateSignalStatus(dedupe_key, status as SignalStatus);
        return NextResponse.json({ success, dedupe_key, status });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to update signal status' },
            { status: 500 }
        );
    }
}
