import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IntelligenceClient from './IntelligenceClient';
import { getArticles, getSiteSettings } from '@/lib/db';
import { getSignals } from '@/lib/signals';

export const dynamic = 'force-dynamic';

export default async function IntelligencePage() {
  const [settings, articles, signals] = await Promise.all([
    getSiteSettings(),
    getArticles('intelligence', false),
    getSignals(undefined, 12),
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1 }}>
        <IntelligenceClient articles={articles} signals={signals} adsense={settings.adsense} />
      </main>
      <Footer />
    </div>
  );
}
