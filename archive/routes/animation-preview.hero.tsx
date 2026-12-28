import { createFileRoute } from '@tanstack/react-router';
import { HeroDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/hero')({
  head: () => ({ meta: [
    { title: 'Particle Hero — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Gold particles coalesce into a rotating 3D dining table. Cursor-reactive particle hero animation concept.' },
    { property: 'og:title', content: 'Particle Hero — SteelX Décor' },
    { property: 'og:description', content: 'Particles form a rotating 3D table in this animation concept demo.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: HeroDemoPage,
});
