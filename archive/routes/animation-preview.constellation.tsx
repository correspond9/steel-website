import { createFileRoute } from '@tanstack/react-router';
import { ConstellationDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/constellation')({
  head: () => ({ meta: [
    { title: 'Constellation Navigation — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Tables subcategories as nodes in a gold constellation; click a node to open its real subcategory page.' },
    { property: 'og:title', content: 'Constellation Navigation — SteelX Décor' },
    { property: 'og:description', content: 'Browse table subcategories as a network of light.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ConstellationDemoPage,
});
