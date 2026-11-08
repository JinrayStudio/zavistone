import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { BASE_URL, getOrganizationSchema, getWebsiteSchema } from '@/lib/seo';

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: 'Zavistone | Decoding Reality, Hardening Value',
  description: 'Zavistone transforms insights into digital assets. A digital asset management platform with 15 years of market foresight. Intelligence, Portfolio, and Exclusive Tools.',
  keywords: ['digital assets', 'investment', 'AI', 'fintech', 'market analysis', 'Searfit', 'VASO'],
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Zavistone | Decoding Reality, Hardening Value',
    description: 'Zavistone transforms insights into digital assets.',
    type: 'website',
    url: BASE_URL,
    siteName: 'Zavistone',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Zavistone Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zavistone | Decoding Reality, Hardening Value',
    description: 'Zavistone transforms insights into digital assets.',
    images: ['/logo.png'],
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en" translate="no" suppressHydrationWarning>
      <head>
        <meta name="google" content="notranslate" />
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {/* JSON-LD Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="notranslate">
        {children}

        {/* GA4 Integration Framework (Active when NEXT_PUBLIC_GA_ID env var is present) */}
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
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
