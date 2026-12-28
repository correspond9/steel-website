import { createFileRoute, notFound } from '@tanstack/react-router';
import { ComingSoonProduct, NotFoundCatalogue } from '@/components/catalogue-pages';
import { getProductPage } from '@/lib/catalogue-products.functions';
import { findSubcategory } from '@/lib/sitemap';

export const Route = createFileRoute('/ss-pvd-architectural/$category/$sub/$product')({
  loader: async ({ params }) => {
    const row = findSubcategory('ss-pvd-architectural', params.category, params.sub);
    if (!row) throw notFound();
    const product = await getProductPage({ data: { path: `ss-pvd-architectural/${params.category}/${params.sub}`, slug: params.product } });
    if (!product) throw notFound();
    return { row, product };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.product.finish} SS PVD ${loaderData.product.name} | SteelX Décor` }, { name: 'description', content: `${loaderData.product.id} ${loaderData.product.name} in ${loaderData.product.finish} SS PVD by SteelX Décor.` }] : [{ title: 'Not found | SteelX Décor' }, { name: 'robots', content: 'noindex' }] }),
  component: Page,
  notFoundComponent: NotFoundCatalogue,
  errorComponent: NotFoundCatalogue,
});

function Page() {
  const { row, product } = Route.useLoaderData();
  return <ComingSoonProduct row={row} product={product} />;
}
