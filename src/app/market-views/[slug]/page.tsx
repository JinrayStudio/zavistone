import { notFound } from 'next/navigation';
import { getPostBySlug, getAllPostSlugs } from '@/lib/posts';
import ReportLayout from '@/components/ReportLayout';
import { getArticleSchema, getBreadcrumbSchema, getCanonicalUrl, BASE_URL } from '@/lib/seo';

// ================================================
// Static Generation
// ================================================
export async function generateStaticParams() {
    const slugs = getAllPostSlugs();
    return slugs.map((slug) => ({ slug }));
}

// ================================================
// Metadata Generation
// ================================================
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        return { title: 'Post Not Found | Zavistone' };
    }

    const canonicalUrl = post.canonical_url || getCanonicalUrl(`/market-views/${slug}`);
    const seoTitle = post.seo_title || `${post.title} | Zavistone Market Views`;
    const seoDesc = post.seo_description || post.summary;

    return {
        title: seoTitle,
        description: seoDesc,
        keywords: post.keywords,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: seoTitle,
            description: seoDesc,
            url: canonicalUrl,
            siteName: 'Zavistone Asset Management',
            type: 'article',
            publishedTime: post.published_at,
            modifiedTime: post.updated_at,
            authors: [post.author],
            images: [
                {
                    url: post.featured_image?.startsWith('http') ? post.featured_image : `${BASE_URL}${post.featured_image || '/logo.png'}`,
                    alt: post.title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: seoTitle,
            description: seoDesc,
            images: [post.featured_image?.startsWith('http') ? post.featured_image : `${BASE_URL}${post.featured_image || '/logo.png'}`],
        },
    };
}

// ================================================
// Page Component
// ================================================
export default async function MarketViewPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    // Transform post to ReportData format
    const reportData = {
        title: post.title,
        date: post.published_at || post.date || '',
        author: post.author,
        classification: post.classification,
        reference: post.reference,
        target: post.target,
        category: post.category,
        executiveSummary: post.executiveSummary || post.summary,
        keyTakeaways: post.keyTakeaways,
        content: post.content,
    };

    // JSON-LD Schemas
    const articleSchema = getArticleSchema({
        title: post.title,
        description: post.summary,
        slug: post.slug,
        publishedAt: post.published_at,
        updatedAt: post.updated_at,
        author: post.author,
        category: post.category,
        image: post.featured_image,
    });

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Market Views', url: '/market-views' },
        { name: post.title, url: `/market-views/${post.slug}` },
    ]);

    return (
        <>
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <ReportLayout report={reportData} />
        </>
    );
}
