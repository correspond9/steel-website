import { createFileRoute } from '@tanstack/react-router';
import { ProductMaster } from '@/components/product-master';

export const Route = createFileRoute('/product-page-master-template')({
  head: () => ({ meta: [
    { title: 'Product Page Master Template — steelxdecor.in' },
    { name: 'description', content: 'Explore the DT-001 Aurelia Dining Table: sculptural SS PVD craftsmanship, natural marble, bespoke finishes and product specifications.' },
    { property: 'og:title', content: 'Aurelia Product Page Master Template — steelxdecor.in' },
    { property: 'og:description', content: 'Discover the Aurelia dining table, finish palette, dimensions, care and complete collection.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ProductMaster,
});