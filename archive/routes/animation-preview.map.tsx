import { createFileRoute } from '@tanstack/react-router';
import { MapDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/map')({
  head: () => ({ meta: [
    { title: 'Project Map — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Actual India outline with glowing project-city hubs and arcs of light at real city coordinates.' },
    { property: 'og:title', content: 'Project Map — SteelX Décor' },
    { property: 'og:description', content: 'Project cities plotted on a real-coordinate map of India.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: MapDemoPage,
});
