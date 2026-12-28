import { createFileRoute } from '@tanstack/react-router';
import { GaugesDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/gauges')({
  head: () => ({ meta: [
    { title: 'Particle Gauges — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Statistics drawn as filling particle rings that count up on view; click a gauge to replay.' },
    { property: 'og:title', content: 'Particle Gauges — SteelX Décor' },
    { property: 'og:description', content: '150+ projects, 99% on-time, 6 PVD finishes as particle gauges.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: GaugesDemoPage,
});
