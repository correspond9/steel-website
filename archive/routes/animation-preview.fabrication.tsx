import { createFileRoute } from '@tanstack/react-router';
import { FabricationDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/fabrication')({
  head: () => ({ meta: [
    { title: 'Fabrication Sequence — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Scroll-driven fabrication animation: sheet, laser cutting with sparks, forming, welding and PVD gold polish.' },
    { property: 'og:title', content: 'Fabrication Sequence — SteelX Décor' },
    { property: 'og:description', content: 'Watch a steel sheet become a gold frame, driven by scrolling.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: FabricationDemoPage,
});
