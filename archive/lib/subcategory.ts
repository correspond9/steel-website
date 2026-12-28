import hero from '@/assets/subcategory-hero-clean.jpg.asset.json';
import swirl from '@/assets/subcategory-swirl.jpg.asset.json';
import d1 from '@/assets/subcategory-dt-1.jpg.asset.json';
import d2 from '@/assets/subcategory-dt-2.jpg.asset.json';
import d3 from '@/assets/subcategory-dt-3.jpg.asset.json';
import d4 from '@/assets/subcategory-dt-4.jpg.asset.json';
import d5 from '@/assets/subcategory-dt-5.jpg.asset.json';
import d6 from '@/assets/subcategory-dt-6.jpg.asset.json';
import d7 from '@/assets/subcategory-dt-7.jpg.asset.json';
import d8 from '@/assets/subcategory-dt-8.jpg.asset.json';

export const subPhotos = { hero: hero.url, swirl: swirl.url };

export type DiningTable = { code: string; name: string; image: string; design: string; shape: string; seating: string; top: string; finish: string; order: number };
/** Codes and names come from the screenshot; shape/seating/top/finish values are illustrative placeholders. */
export const diningTables: DiningTable[] = [
  { code: 'DT-001', name: 'Flare Dining Table', image: d1.url, design: 'Sculptural', shape: 'Round', seating: '6 Seater', top: 'Marble', finish: 'Champagne Gold', order: 1 },
  { code: 'DT-002', name: 'Arc Dining Table', image: d2.url, design: 'Pedestal', shape: 'Rectangular', seating: '8 Seater', top: 'Marble', finish: 'Champagne Gold', order: 2 },
  { code: 'DT-003', name: 'Column Dining Table', image: d3.url, design: 'Pedestal', shape: 'Round', seating: '6 Seater', top: 'Marble', finish: 'Brushed Gold', order: 3 },
  { code: 'DT-004', name: 'Vista Dining Table', image: d4.url, design: 'Sculptural', shape: 'Rectangular', seating: '8 Seater', top: 'Marble', finish: 'Champagne Gold', order: 4 },
  { code: 'DT-005', name: 'Riva Dining Table', image: d5.url, design: 'Pedestal', shape: 'Oval', seating: '8 Seater', top: 'Marble', finish: 'Brushed Gold', order: 5 },
  { code: 'DT-006', name: 'Infinity Dining Table', image: d6.url, design: 'Sculptural', shape: 'Oval', seating: '8 Seater', top: 'Marble', finish: 'Rose Gold', order: 6 },
  { code: 'DT-007', name: 'Duo Dining Table', image: d7.url, design: 'Twin Base', shape: 'Rectangular', seating: '10 Seater', top: 'Marble', finish: 'Champagne Gold', order: 7 },
  { code: 'DT-008', name: 'Prism Dining Table', image: d8.url, design: 'Sculptural', shape: 'Rectangular', seating: '10 Seater', top: 'Stone', finish: 'Bronze', order: 8 },
];

export type TableFilters = Partial<Record<'design' | 'shape' | 'seating' | 'top' | 'finish', string>>;
export const filterKeys = ['design', 'shape', 'seating', 'top', 'finish'] as const;
export const optionsFor = (key: (typeof filterKeys)[number]) => Array.from(new Set(diningTables.map((t) => t[key])));

/** Keeps tables matching every chosen filter; "Name A–Z" sorts by name, otherwise featured order. */
export function filterTables(filters: TableFilters, sort: 'Featured' | 'Name A–Z' = 'Featured') {
  const list = diningTables.filter((t) => filterKeys.every((k) => !filters[k] || t[k] === filters[k]));
  return [...list].sort((a, b) => (sort === 'Name A–Z' ? a.name.localeCompare(b.name) : a.order - b.order));
}
