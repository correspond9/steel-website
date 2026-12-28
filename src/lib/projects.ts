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
  { name: 'The Elysian Hotel', location: 'Mumbai, India', category: 'Hospitality', image: residence.url },
  { name: 'Aurelia Residences', location: 'Bengaluru, India', category: 'Residential', image: hotel.url },
  { name: 'Vantage Corporate HQ', location: 'Hyderabad, India', category: 'Commercial', image: lounge.url },
  { name: 'Helix Executive Office', location: 'Delhi, India', category: 'Office', image: office.url },
  { name: 'Serene Wellness Club', location: 'Goa, India', category: 'Commercial', image: wellness.url },
];
export function filterProjects(category: ProjectCategory) {
  return category === 'All Projects' ? completedProjects : completedProjects.filter(project => project.category === category);
}
export const projectStatistics = { delivered: 250, finishes: 6, sectors: 4 };