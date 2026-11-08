// SEO & JSON-LD Structured Data Helpers

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://zavistone.com';

export interface SEOProps {
    title: string;
    description: string;
    slug?: string;
    image?: string;
    publishedAt?: string;
    updatedAt?: string;
    author?: string;
    category?: string;
}

// Generate Canonical URL
export function getCanonicalUrl(path: string = ''): string {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${BASE_URL}${cleanPath}`;
}

// Organization JSON-LD Schema
export function getOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'FinancialService',
        name: 'Zavistone Asset Management',
        url: BASE_URL,
        logo: `${BASE_URL}/logo.png`,
        description: 'Zavistone transforms insights into digital assets. A digital asset platform powering the AI economy.',
        sameAs: [
            'https://twitter.com/zavistone',
            'https://linkedin.com/company/zavistone',
        ],
    };
}

// Website JSON-LD Schema
export function getWebsiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Zavistone Platform',
        url: BASE_URL,
        potentialAction: {
            '@type': 'SearchAction',
            target: `${BASE_URL}/search?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
        },
    };
}

// Article JSON-LD Schema
export function getArticleSchema(props: SEOProps) {
    const canonical = getCanonicalUrl(props.slug ? `/market-views/${props.slug}` : '');

    return {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: props.title,
        description: props.description,
        url: canonical,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonical,
        },
        image: props.image ? (props.image.startsWith('http') ? props.image : `${BASE_URL}${props.image}`) : `${BASE_URL}/logo.png`,
        datePublished: props.publishedAt || new Date().toISOString(),
        dateModified: props.updatedAt || props.publishedAt || new Date().toISOString(),
        author: {
            '@type': 'Organization',
            name: props.author || 'Zavistone Research',
            url: BASE_URL,
        },
        publisher: {
            '@type': 'Organization',
            name: 'Zavistone Asset Management',
            logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/logo.png`,
            },
        },
        articleSection: props.category || 'Strategic Intelligence',
    };
}

// Breadcrumb JSON-LD Schema
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
        })),
    };
}
