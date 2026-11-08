import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { BASE_URL, getOrganizationSchema, getWebsiteSchema } from '@/lib/seo';
import { LanguageProvider } from '@/context/LanguageContext';

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  title: 'Zavistone | Building a Legacy Beyond Borders',
  description: 'Global digital venture studio founded by JINRAY. Ideas into Assets. Experiences into Value. Scaling digital media, creative IP, sovereign AI intelligence, and institutional digital asset infrastructure.',
  keywords: [
    'Zavistone',
    'JINRAY',
    'Digital Venture Studio',
    'Searfit',
    'Jinray Studio',
    'Zavistone Intelligence',
    'Digital Ventures',
    'VASO Infrastructure',
    'AI Compute Standard',
    'Digital Assets',
  ],
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Zavistone | Building a Legacy Beyond Borders',
    description: 'Ideas into Assets. Experiences into Value. A global digital venture studio founded by JINRAY.',
    type: 'website',
    url: BASE_URL,
    siteName: 'Zavistone',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Zavistone Wordmark',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zavistone | Building a Legacy Beyond Borders',
    description: 'Ideas into Assets. Experiences into Value. Global digital venture studio founded by JINRAY.',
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
        <LanguageProvider>
          {children}
        </LanguageProvider>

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
