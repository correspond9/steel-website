import { createFileRoute } from '@tanstack/react-router';
import { CollectionPage } from '@/components/catalogue-pages';

export const Route = createFileRoute('/ss-pvd-architectural/')({
  head: () => ({ meta: [{ title: 'SS PVD Architectural Collection | SteelX Décor' }, { name: 'description', content: 'All SS PVD Architectural categories and subcategories by SteelX Décor.' }] }),
  component: () => <CollectionPage collection="ss-pvd-architectural" />,
});
