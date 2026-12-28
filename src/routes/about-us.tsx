import { createFileRoute } from '@tanstack/react-router';
import { AboutLive } from '@/components/about-live';
export const Route = createFileRoute('/about-us')({
  head: () => ({ meta: [
    { title: 'Get to Know Us — Steel Decor | Bespoke Metal Fabrication' },
    { name: 'description', content: 'Your one-stop destination for all kinds of bespoke metal fabrication. Meet Steel Decor — a full-time metal fabrication company in Mumbai with over a decade of experience.' },
    { property: 'og:title', content: 'Get to Know Us — Steel Decor' },
    { property: 'og:description', content: 'Precision and craftsmanship in every project, from cutting and welding to bending, forming and surface coating.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AboutLive,
});
