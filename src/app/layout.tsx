import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { BASE_URL, getOrganizationSchema, getWebsiteSchema } from '@/lib/seo';
import { LanguageProvider } from '@/context/LanguageContext';
import { getSiteSettings } from '@/lib/db';
import AdminModeBar from '@/components/AdminModeBar';

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings.seo.siteTitle || 'ZAVISTONE | Global Opportunity Intelligence';
  const description =
    settings.seo.siteDescription ||
    'Discover Opportunities. Build Without Borders. We explore emerging markets, validate business opportunities, and connect people and resources to turn ideas into action.';
  const ogImage = settings.seo.ogImage || '/logo.png';

  return {
    title,
    description,
    keywords: [
      'ZAVISTONE',
      'Global Opportunity Intelligence',
      'Opportunity Scan',
      'Business Validation',
      'Strategic Connection',
      'Without Borders',
      'JINRAY',
      'SEARFIT',
      'VASO',
    ],
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: BASE_URL,
      siteName: 'ZAVISTONE',
      images: [{ url: ogImage, width: 1200, height: 630, alt: 'ZAVISTONE' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    verification: gscVerification ? { google: gscVerification } : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();
  const settings = await getSiteSettings();
  const { design, adsense } = settings;

  const adsenseActive = Boolean(adsense.enabled && adsense.publisher_id?.trim());

  return (
    <html lang="en" translate="no" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        <style>{`:root {
          --zavi-navy: ${design.primaryColor || '#101827'};
          --zavi-charcoal: ${design.secondaryColor || '#17191D'};
          --zavi-ivory: ${design.lightBgColor || '#F5F2EA'};
          --zavi-gold: ${design.accentColor || '#B9A77B'};
          --zavi-warm-gray: ${design.neutralColor || '#A8A49B'};
        }`}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="notranslate">
        <LanguageProvider>
          {children}
          <AdminModeBar />
        </LanguageProvider>

        {adsenseActive && (
          <Script
            id="google-adsense"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.publisher_id}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
