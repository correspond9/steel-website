import { createFileRoute } from '@tanstack/react-router';
import { ProjectsPortfolio } from '@/components/projects-portfolio';
export const Route = createFileRoute('/projects')({
  head: () => ({ meta: [
    { title: 'Projects & Portfolio — SteelX Décor' },
    { name: 'description', content: 'Explore SteelX Décor SS PVD furniture across residential, hospitality, retail and corporate spaces, signature projects and bespoke fabrication.' },
    { property: 'og:title', content: 'Projects & Portfolio — SteelX Décor' },
    { property: 'og:description', content: 'Signature spaces elevated with sculptural SS PVD furniture. Explore the SteelX Décor project portfolio.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ProjectsPortfolio,
});
