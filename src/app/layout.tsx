import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { BASE_URL, getOrganizationSchema, getWebsiteSchema } from '@/lib/seo';
import { LanguageProvider } from '@/context/LanguageContext';
import { getSiteSettings } from '@/lib/db';
import AdminModeBar from '@/components/AdminModeBar';

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070B09',
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = 'Zavistone — Clear signals. Lasting digital assets.';
  const description =
    'Zavistone is a digital asset studio. We design and operate focused digital products and media brands built to endure.';
  const ogImage = settings.seo.ogImage || '/logo.png';

  return {
    title,
    description,
    keywords: [
      'ZAVISTONE',
      'Digital Asset Studio',
      'Digital Assets',
      'LIFE CODE',
      'Martin 세 문장',
      'SEARFIT',
      'Gumroad',
    ],
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: '/',
    },
    icons: {
      icon: [{ url: '/brand/z-mark.svg', type: 'image/svg+xml' }],
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: BASE_URL,
      siteName: 'ZAVISTONE',
      locale: 'en_US',
      alternateLocale: ['ko_KR'],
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
