import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/admin';
import { getAllPosts } from '@/lib/posts';
import { upsertSupabaseContent, isSupabaseConfigured } from '@/lib/supabase';
import { logAutomation } from '@/lib/logger';

export async function POST(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!isSupabaseConfigured()) {
        return NextResponse.json({
            success: false,
            message: 'Supabase credentials not configured in environment variables. Operating in MDX-only mode.',
        });
    }

    try {
        const posts = getAllPosts();
        let syncedCount = 0;

        for (const post of posts) {
            const success = await upsertSupabaseContent(post);
            if (success) syncedCount++;
        }

        await logAutomation(
            'MDX_SUPABASE_SYNC',
            'SUCCESS',
            `Successfully synced ${syncedCount}/${posts.length} MDX posts to Supabase database`
        );

        return NextResponse.json({
            success: true,
            syncedCount,
            totalCount: posts.length,
            message: `Synced ${syncedCount} items to Supabase DB`,
        });
    } catch (error) {
        const errMessage = error instanceof Error ? error.message : 'Unknown error';
        await logAutomation('MDX_SUPABASE_SYNC', 'ERROR', `Sync failed: ${errMessage}`);

        return NextResponse.json({ error: errMessage }, { status: 500 });
    }
}
