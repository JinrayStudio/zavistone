import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { ContentItem, ContentStatus, ContentType } from './types/content';
import { getSupabaseContentBySlug } from './supabase';

// ================================================
// Types (26 required fields supported)
// ================================================
export interface PostMeta extends ContentItem {
    // Additional optional legacy frontmatter helpers
    classification?: 'CONFIDENTIAL' | 'INTERNAL' | 'PUBLIC';
    reference?: string;
    target?: string;
    executiveSummary?: string;
    keyTakeaways?: string[];
}

export interface Post extends PostMeta {
    content: string;
}

// ================================================
// Paths
// ================================================
const postsDirectory = path.join(process.cwd(), 'content/market-views');

// Default fallback values for required fields
function buildDefaultContentItem(slug: string, data: Record<string, unknown>, content: string = ''): PostMeta {
    const defaultTitle = (data.title as string) || slug.replace(/-/g, ' ').toUpperCase();
    const defaultDate = (data.date as string) || new Date().toISOString();
    const defaultAuthor = (data.author as string) || 'Zavistone Research';
    const defaultSummary = (data.summary as string) || (data.executiveSummary as string) || '';
    const defaultCategory = (data.category as string) || 'Strategic Alpha';
    const defaultType = (data.content_type as ContentType) || 'Market View';

    return {
        id: (data.id as string) || undefined,
        slug,
        title: defaultTitle,
        category: defaultCategory,
        sub_category: (data.sub_category as string) || '',
        content_type: defaultType,
        summary: defaultSummary,
        body: content,
        author: defaultAuthor,
        published_at: (data.published_at as string) || defaultDate,
        date: (data.date as string) || defaultDate,
        updated_at: (data.updated_at as string) || defaultDate,
        featured_image: (data.featured_image as string) || (data.thumbnail as string) || '/hero-bg.jpg',
        thumbnail: (data.thumbnail as string) || '/hero-bg.jpg',
        tags: Array.isArray(data.tags) ? data.tags : ['Zavistone', 'Intelligence'],
        keywords: Array.isArray(data.keywords) ? data.keywords : ['digital assets', 'AI compute'],
        search_intent: (data.search_intent as string) || 'Informational',
        seo_title: (data.seo_title as string) || `${defaultTitle} | Zavistone`,
        seo_description: (data.seo_description as string) || defaultSummary,
        canonical_url: (data.canonical_url as string) || `https://zavistone.com/market-views/${slug}`,
        source_urls: Array.isArray(data.source_urls) ? data.source_urls : [],
        source_type: (data.source_type as string) || 'Primary',
        fact_check_status: (data.fact_check_status as string) || 'VERIFIED',
        freshness_score: typeof data.freshness_score === 'number' ? data.freshness_score : 100,
        seo_score: typeof data.seo_score === 'number' ? data.seo_score : 90,
        opportunity_score: typeof data.opportunity_score === 'number' ? data.opportunity_score : 85,
        status: (data.status as ContentStatus) || 'published',

        // Legacy extensions
        classification: data.classification as PostMeta['classification'],
        reference: data.reference as string,
        target: data.target as string,
        executiveSummary: data.executiveSummary as string,
        keyTakeaways: Array.isArray(data.keyTakeaways) ? data.keyTakeaways : undefined,
    };
}

// ================================================
// Get all posts (sorted by date, newest first)
// ================================================
export function getAllPosts(): PostMeta[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(postsDirectory);

    const posts = fileNames
        .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.mdx?$/, '');
            const fullPath = path.join(postsDirectory, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            const { data, content } = matter(fileContents);

            return buildDefaultContentItem(slug, data, content);
        });

    return posts.sort((a, b) => {
        if (a.published_at < b.published_at) return 1;
        if (a.published_at > b.published_at) return -1;
        return 0;
    });
}

// ================================================
// Get single post by slug (With DB Safe Merge)
// ================================================
export function getPostBySlug(slug: string): Post | null {
    const possibleExtensions = ['.mdx', '.md'];

    for (const ext of possibleExtensions) {
        const fullPath = path.join(postsDirectory, `${slug}${ext}`);

        if (fs.existsSync(fullPath)) {
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            const { data, content } = matter(fileContents);

            const item = buildDefaultContentItem(slug, data, content);

            return {
                ...item,
                content,
            };
        }
    }

    return null;
}

// Get Post with async Supabase metadata enrichment if available
export async function getPostBySlugWithDBSync(slug: string): Promise<Post | null> {
    const localPost = getPostBySlug(slug);
    if (!localPost) return null;

    try {
        const dbMetadata = await getSupabaseContentBySlug(slug);
        if (dbMetadata) {
            return {
                ...localPost,
                ...dbMetadata,
                // Ensure content and slug remain preserved from MDX source of truth
                content: localPost.content,
                slug: localPost.slug,
            };
        }
    } catch {
        // Safe fallback
    }

    return localPost;
}

// ================================================
// Get all post slugs (for static generation)
// ================================================
export function getAllPostSlugs(): string[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(postsDirectory);

    return fileNames
        .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
        .map((fileName) => fileName.replace(/\.mdx?$/, ''));
}

// ================================================
// Format date for display
// ================================================
export function formatDate(dateString?: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString.toUpperCase();

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
    }).toUpperCase();
}
