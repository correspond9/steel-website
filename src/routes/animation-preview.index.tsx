import { createFileRoute } from '@tanstack/react-router';
import { AnimationDemoHub } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/')({
  head: () => ({ meta: [
    { title: '3D & Particle Animation Concepts — SteelX Décor' },
    { name: 'description', content: 'Six animation concept demos, one per page: particle hero, fabrication sequence, 3D product viewer, constellation, project map and particle gauges.' },
    { property: 'og:title', content: '3D & Particle Animation Concepts — SteelX Décor' },
    { property: 'og:description', content: 'Pick a concept page: particle hero, scroll fabrication, interactive 3D product, constellation navigation, project map, particle gauges.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AnimationDemoHub,
});
