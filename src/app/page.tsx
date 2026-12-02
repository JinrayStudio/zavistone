import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlockRenderer from '@/components/blocks/BlockRenderer';
import {
  getPageBlocks,
  getOpportunities,
  getArticles,
  getServices,
  getVentures,
  getSiteSettings,
} from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, blocks, opportunities, intelArticles, wbArticles, services, ventures] =
    await Promise.all([
      getSiteSettings(),
      getPageBlocks('home', false),
      getOpportunities(false),
      getArticles('intelligence', false),
      getArticles('without-borders', false),
      getServices(false),
      getVentures(false),
    ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1 }}>
        <BlockRenderer
          blocks={blocks}
          opportunities={opportunities}
          intelligenceArticles={intelArticles}
          withoutBordersArticles={wbArticles}
          services={services}
          ventures={ventures}
          adsense={settings.adsense}
        />
      </main>
      <Footer />
    </div>
  );
}
