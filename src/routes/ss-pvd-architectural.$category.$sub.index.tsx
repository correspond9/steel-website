import { createFileRoute, notFound } from '@tanstack/react-router';
import { ComingSoonSubcategory, NotFoundCatalogue } from '@/components/catalogue-pages';
import { SubcategoryMaster } from '@/components/subcategory-master';
import { getDesigns } from '@/lib/catalogue-products.functions';
import { findSubcategory, liveSubcategories } from '@/lib/sitemap';

export const Route = createFileRoute('/ss-pvd-architectural/$category/$sub/')({
  loader: async ({ params }) => { const row = findSubcategory('ss-pvd-architectural', params.category, params.sub); if (!row) throw notFound(); const designs = await getDesigns({ data: { path: `ss-pvd-architectural/${params.category}/${params.sub}` } }); return { row, designs }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.row.name} | SteelX Décor` }, { name: 'description', content: `${loaderData.row.name} in SS PVD by SteelX Décor.` }] : [{ title: 'Not found | SteelX Décor' }, { name: 'robots', content: 'noindex' }] }),
  component: Page,
  notFoundComponent: NotFoundCatalogue,
  errorComponent: NotFoundCatalogue,
});

function Page() {
  const { row, designs } = Route.useLoaderData();
  if (liveSubcategories.includes(`ss-pvd-architectural/${row.categorySlug}/${row.slug}`)) return <SubcategoryMaster />;
  return <ComingSoonSubcategory row={row} designs={designs} />;
}
