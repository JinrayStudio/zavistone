import { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';
import { BASE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();

    // Journal URLs
    const journalUrls: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${BASE_URL}/journal/${post.slug}`,
        lastModified: post.updated_at || post.published_at || new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    // Legacy market views URLs (preserved)
    const marketViewUrls: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${BASE_URL}/market-views/${post.slug}`,
        lastModified: post.updated_at || post.published_at || new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
    }));

    const staticUrls: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/ecosystem`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/ventures`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/intelligence`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/journal`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
    ];

    return [...staticUrls, ...journalUrls, ...marketViewUrls];
}
