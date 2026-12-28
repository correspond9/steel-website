import hero from '@/assets/projects-hero.jpg.asset.json';
import residence from '@/assets/projects-residence.jpg.asset.json';
import hotel from '@/assets/projects-hotel.jpg.asset.json';
import retail from '@/assets/projects-retail.jpg.asset.json';
import office from '@/assets/projects-office.jpg.asset.json';
import lounge from '@/assets/projects-lounge.jpg.asset.json';
import wellness from '@/assets/projects-wellness.jpg.asset.json';
import process from '@/assets/projects-process-clean.jpg.asset.json';
import featuredResidence from '@/assets/projects-featured-residence.jpg.asset.json';
import featuredHotel from '@/assets/projects-featured-hotel.jpg.asset.json';
import featuredOffice from '@/assets/projects-featured-office.jpg.asset.json';
import testimonial from '@/assets/projects-testimonial.jpg.asset.json';
import vase from '@/assets/projects-vase.jpg.asset.json';

export const projectPhotos = { hero: hero.url, residence: residence.url, hotel: hotel.url, retail: retail.url, office: office.url, lounge: lounge.url, wellness: wellness.url, process: process.url, testimonial: testimonial.url, vase: vase.url, featuredResidence: featuredResidence.url, featuredHotel: featuredHotel.url, featuredOffice: featuredOffice.url };
export const categories = ['Residential', 'Hospitality', 'Commercial', 'Retail', 'Office', 'All Projects'] as const;
export type ProjectCategory = typeof categories[number];
export const completedProjects = [
  { name: 'IndiaBulls', location: 'Mumbai, India', category: 'Commercial', image: '/images/project-indiabulls-1.jpg' },
  { name: 'Amazon', location: 'Hyderabad, India', category: 'Commercial', image: '/images/project-staircase.jpg' },
  { name: 'Finastra', location: 'Pune, India', category: 'Office', image: '/images/project-finastra-1.jpg' },
  { name: 'Doha Bank', location: 'Mumbai, India', category: 'Commercial', image: '/images/project-doha-1.jpg' },
  { name: 'Residence Villa', location: 'Hyderabad, India', category: 'Residential', image: '/images/project-villa-1.jpg' },
  { name: 'Commercial Space', location: 'Mumbai, India', category: 'Commercial', image: '/images/project-commercial-1.jpg' },
];
export function filterProjects(category: ProjectCategory) {
  return category === 'All Projects' ? completedProjects : completedProjects.filter(project => project.category === category);
}
export const projectStatistics = { delivered: 150, finishes: 6, sectors: 4 };