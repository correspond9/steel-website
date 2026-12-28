import { createFileRoute } from '@tanstack/react-router';
import { ProductDemoPage } from '@/components/animation-demo';
export const Route = createFileRoute('/animation-preview/product-3d')({
  head: () => ({ meta: [
    { title: '3D Product Viewer — Animation Concept · SteelX Décor' },
    { name: 'description', content: 'Interactive Three.js dining table: drag to rotate, switch PVD finishes, exploded view.' },
    { property: 'og:title', content: '3D Product Viewer — SteelX Décor' },
    { property: 'og:description', content: 'Rotate a real-time 3D table and change its PVD finish live.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ProductDemoPage,
});
