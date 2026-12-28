import { createFileRoute, notFound } from '@tanstack/react-router';
import { NotFoundCatalogue } from '@/components/catalogue-pages';
import { SubcategoryMaster } from '@/components/subcategory-master';
import { findSubcategory } from '@/lib/sitemap';

export const Route = createFileRoute('/ss-pvd-furniture/$category/$sub/')({
  // Only the live Dining Tables subcategory page is kept in this deployment.
  loader: async ({ params }) => { if (params.category !== 'tables' || params.sub !== 'dining-tables') throw notFound(); const row = findSubcategory('ss-pvd-furniture', params.category, params.sub); if (!row) throw notFound(); return { row }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.row.name} | SteelX Décor` }, { name: 'description', content: `${loaderData.row.name} in SS PVD by SteelX Décor.` }] : [{ title: 'Not found | SteelX Décor' }, { name: 'robots', content: 'noindex' }] }),
  component: Page,
  notFoundComponent: NotFoundCatalogue,
  errorComponent: NotFoundCatalogue,
});

function Page() {
  return <SubcategoryMaster />;
}
