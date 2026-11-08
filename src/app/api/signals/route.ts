import { NextResponse } from 'next/server';
import { getSignals } from '@/lib/signals';

export async function GET() {
    try {
        // Fetch selected signals first, or high scoring signals if none selected yet
        let signals = await getSignals('selected', 20);

        if (signals.length === 0) {
            const all = await getSignals(undefined, 20);
            signals = all.filter((s) => s.total_score >= 70 || s.status === 'selected').slice(0, 10);
        }

        return NextResponse.json({
            success: true,
            count: signals.length,
            signals,
        });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to fetch public signals' },
            { status: 500 }
        );
    }
}
