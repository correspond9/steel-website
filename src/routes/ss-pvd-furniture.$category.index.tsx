import { createFileRoute, notFound } from '@tanstack/react-router';
import { NotFoundCatalogue } from '@/components/catalogue-pages';
import { CategoryMaster } from '@/components/category-master';
import { findCategory } from '@/lib/sitemap';

export const Route = createFileRoute('/ss-pvd-furniture/$category/')({
  // Only the Tables category page is kept in this deployment; all other categories were removed.
  loader: ({ params }) => { if (params.category !== 'tables') throw notFound(); const c = findCategory('ss-pvd-furniture', params.category); if (!c) throw notFound(); return { c }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.c.name} | SS PVD Furniture | SteelX Décor` }, { name: 'description', content: `${loaderData.c.name} in stainless steel PVD by SteelX Décor.` }] : [{ title: 'Not found | SteelX Décor' }, { name: 'robots', content: 'noindex' }] }),
  component: Page,
  notFoundComponent: NotFoundCatalogue,
  errorComponent: NotFoundCatalogue,
});

function Page() {
  return <CategoryMaster />;
}
