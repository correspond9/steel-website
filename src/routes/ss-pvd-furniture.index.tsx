import { createFileRoute } from '@tanstack/react-router';
import { CollectionPage } from '@/components/catalogue-pages';

export const Route = createFileRoute('/ss-pvd-furniture/')({
  head: () => ({ meta: [{ title: 'SS PVD Furniture Collection | SteelX Décor' }, { name: 'description', content: 'All SS PVD Furniture categories and subcategories by SteelX Décor.' }] }),
  component: () => <CollectionPage collection="ss-pvd-furniture" />,
});
