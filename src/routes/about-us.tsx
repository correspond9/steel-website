import { createFileRoute } from '@tanstack/react-router';
import { AboutUs } from '@/components/about-us';

export const Route = createFileRoute('/about-us')({
  head: () => ({ meta: [
    { title: 'About Us — SteelX Décor | Architectural SS PVD Furniture' },
    { name: 'description', content: 'Discover SteelX Décor: architectural stainless steel furniture, premium PVD finishes, production capabilities and a bespoke customization journey.' },
    { property: 'og:title', content: 'About Us — SteelX Décor' },
    { property: 'og:description', content: 'Explore the SteelX Décor brand story, furniture collections, precision manufacturing and custom solutions for every space.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AboutUs,
});