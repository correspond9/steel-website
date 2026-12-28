import { createFileRoute, notFound } from '@tanstack/react-router';
import { ComingSoonCategory, NotFoundCatalogue } from '@/components/catalogue-pages';
import { CategoryMaster } from '@/components/category-master';
import { findCategory, liveCategories } from '@/lib/sitemap';

export const Route = createFileRoute('/ss-pvd-furniture/$category/')({
  loader: ({ params }) => { const c = findCategory('ss-pvd-furniture', params.category); if (!c) throw notFound(); return { c }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.c.name} | SS PVD Furniture | SteelX Décor` }, { name: 'description', content: `${loaderData.c.name} in stainless steel PVD by SteelX Décor.` }] : [{ title: 'Not found | SteelX Décor' }, { name: 'robots', content: 'noindex' }] }),
  component: Page,
  notFoundComponent: NotFoundCatalogue,
  errorComponent: NotFoundCatalogue,
});

function Page() {
  const { c } = Route.useLoaderData();
  if (liveCategories.includes(`ss-pvd-furniture/${c.slug}`)) return <CategoryMaster />;
  return <ComingSoonCategory collection="ss-pvd-furniture" name={c.name} slug={c.slug} subcategories={c.subcategories} />;
}
