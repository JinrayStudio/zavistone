import { NextResponse } from 'next/server';
import RSS from 'rss';
import { getAllPosts } from '@/lib/posts';
import { BASE_URL } from '@/lib/seo';

export async function GET() {
    const feed = new RSS({
        title: 'Zavistone Market Views & Intelligence',
        description: 'Strategic intelligence on the transition to Intelligence-Compute production model and digital assets.',
        site_url: BASE_URL,
        feed_url: `${BASE_URL}/rss.xml`,
        image_url: `${BASE_URL}/logo.png`,
        language: 'en',
        pubDate: new Date(),
        copyright: `© ${new Date().getFullYear()} Zavistone Asset Management`,
    });

    const posts = getAllPosts();

    posts.forEach((post) => {
        feed.item({
            title: post.title,
            description: post.summary || post.seo_description || '',
            url: `${BASE_URL}/market-views/${post.slug}`,
            guid: post.slug,
            categories: [post.category, post.content_type],
            author: post.author,
            date: post.published_at || new Date(),
        });
    });

    return new NextResponse(feed.xml({ indent: true }), {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 's-maxage=3600, stale-while-revalidate',
        },
    });
}
