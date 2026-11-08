import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/admin';
import { runSignalScan } from '@/lib/signals';

export async function POST(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const result = await runSignalScan();
        return NextResponse.json({
            success: true,
            collectedCount: result.collectedCount,
            newSignalsCount: result.newSignalsCount,
            topSignals: result.topSignals,
            message: `Signal Scan complete: ${result.collectedCount} items processed, ${result.newSignalsCount} unique signals stored.`,
        });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Signal Scan failed' },
            { status: 500 }
        );
    }
}
