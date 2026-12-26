// SEO & JSON-LD Structured Data Helpers for Zavistone — Digital Asset Studio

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
        '@type': 'Organization',
        name: 'Zavistone',
        legalName: 'Zavistone',
        url: BASE_URL,
        logo: `${BASE_URL}/brand/z-mark.svg`,
        description: 'Zavistone is a digital asset studio. We design and operate focused digital products and media brands built to endure.',
        founder: {
            '@type': 'Person',
            name: 'JINRAY',
            jobTitle: 'Founder',
        },
        slogan: 'Clear signals. Lasting digital assets.',
        sameAs: [
            'https://www.youtube.com/@martin3sentences',
            'https://www.threads.net/@martin.zavistone',
            'https://www.instagram.com/zavistone/',
            'https://x.com/kgun3838',
            'https://zavistone.gumroad.com',
        ],
    };
}

// Website JSON-LD Schema
export function getWebsiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Zavistone',
        alternateName: 'Zavistone Digital Asset Studio',
        url: BASE_URL,
        inLanguage: ['en', 'ko'],
    };
}

// Article JSON-LD Schema
export function getArticleSchema(props: SEOProps) {
    const canonical = getCanonicalUrl(props.slug ? `/journal/${props.slug}` : '');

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
            name: props.author || 'Zavistone',
            url: BASE_URL,
        },
        publisher: {
            '@type': 'Organization',
            name: 'Zavistone',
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
