import { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/seo';
import { getArticles, getServices, getVentures } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, services, ventures] = await Promise.all([
    getArticles(undefined, false),
    getServices(false),
    getVentures(false),
  ]);

  const staticRoutes = [
    '/',
    '/opportunity/',
    '/intelligence/',
    '/without-borders/',
    '/ventures/',
    '/about/',
    '/contact/',
    '/privacy/',
    '/terms/',
    '/cookies/',
    '/disclaimer/',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '/' ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${BASE_URL}/opportunity/${s.slug}/`,
    lastModified: new Date(s.updated_at || Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const ventureRoutes = ventures.map((v) => ({
    url: `${BASE_URL}/ventures/${v.slug}/`,
    lastModified: new Date(v.updated_at || Date.now()),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${BASE_URL}/${a.section}/${a.slug}/`,
    lastModified: new Date(a.updated_at || a.published_at || Date.now()),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...ventureRoutes, ...articleRoutes];
}
