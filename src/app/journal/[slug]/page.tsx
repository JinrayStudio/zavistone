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
        return { title: 'Report Not Found | Zavistone Journal' };
    }

    const canonicalUrl = getCanonicalUrl(`/journal/${slug}`);
    const seoTitle = `${post.title} | Zavistone Journal`;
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
            siteName: 'Zavistone',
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
export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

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
        { name: 'Journal', url: '/journal' },
        { name: post.title, url: `/journal/${post.slug}` },
    ]);

    return (
        <>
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
