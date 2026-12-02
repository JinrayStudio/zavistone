import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OpportunityClient from './OpportunityClient';
import { getOpportunities, getServices, getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function OpportunityPage() {
  const [settings, opportunities, services] = await Promise.all([
    getSiteSettings(),
    getOpportunities(false),
    getServices(false),
  ]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header menus={settings.menus} />
      <main style={{ flex: 1 }}>
        <OpportunityClient opportunities={opportunities} services={services} />
      </main>
      <Footer />
    </div>
  );
}
