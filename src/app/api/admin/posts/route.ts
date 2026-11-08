import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth, getGitHubFiles, createGitHubFile, setContentWorkflowStatus } from '@/lib/admin';
import { getAllPosts } from '@/lib/posts';
import { upsertSupabaseContent } from '@/lib/supabase';
import { ContentStatus } from '@/lib/types/content';

// GET: List all posts (Combining MDX posts + Supabase status metadata)
export async function GET(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const posts = getAllPosts();
        return NextResponse.json({ posts });
    } catch {
        // Fallback to GitHub API if local files error
        try {
            const files = await getGitHubFiles();
            return NextResponse.json({ files });
        } catch (error) {
            return NextResponse.json(
                { error: error instanceof Error ? error.message : 'Failed to fetch posts' },
                { status: 500 }
            );
        }
    }
}

// POST: Create new post
export async function POST(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { slug, content, metadata } = await request.json();

        if (!slug || !content) {
            return NextResponse.json(
                { error: 'Slug and content are required' },
                { status: 400 }
            );
        }

        await createGitHubFile(slug, content);

        if (metadata) {
            await upsertSupabaseContent({
                slug,
                body: content,
                ...metadata,
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to create post' },
            { status: 500 }
        );
    }
}

// PATCH: Update post status workflow (draft, review, approved, published, archived)
export async function PATCH(request: NextRequest) {
    const isAuthed = await verifyAuth(request);
    if (!isAuthed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { slug, status } = await request.json();
        if (!slug || !status) {
            return NextResponse.json({ error: 'Slug and status are required' }, { status: 400 });
        }

        const validStatuses: ContentStatus[] = ['draft', 'review', 'approved', 'published', 'archived'];
        if (!validStatuses.includes(status as ContentStatus)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        const success = await setContentWorkflowStatus(slug, status as ContentStatus);
        return NextResponse.json({ success, slug, status });
    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to update workflow status' },
            { status: 500 }
        );
    }
}
