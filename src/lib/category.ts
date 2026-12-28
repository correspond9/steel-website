import hero from '@/assets/category-hero.jpg.asset.json';
import insight from '@/assets/category-insight.jpg.asset.json';
import specTop from '@/assets/category-spec-top.jpg.asset.json';
import specSwirl from '@/assets/category-spec-swirl.jpg.asset.json';
import sheets from '@/assets/category-sheets.jpg.asset.json';
import application from '@/assets/category-application.jpg.asset.json';
import processPhoto from '@/assets/category-process.jpg.asset.json';
import priya from '@/assets/category-priya.jpg.asset.json';
import arjun from '@/assets/category-arjun.jpg.asset.json';
import catalogue from '@/assets/category-catalogue.jpg.asset.json';
import s0 from '@/assets/category-sub-0.jpg.asset.json';
import s1 from '@/assets/category-sub-1.jpg.asset.json';
import s2 from '@/assets/category-sub-2.jpg.asset.json';
import s3 from '@/assets/category-sub-3.jpg.asset.json';
import s4 from '@/assets/category-sub-4.jpg.asset.json';
import s5 from '@/assets/category-sub-5.jpg.asset.json';
import s6 from '@/assets/category-sub-6.jpg.asset.json';
import s7 from '@/assets/category-sub-7.jpg.asset.json';
import s8 from '@/assets/category-sub-8.jpg.asset.json';

export const categoryPhotos = { hero: hero.url, insight: insight.url, specTop: specTop.url, specSwirl: specSwirl.url, sheets: sheets.url, application: application.url, process: processPhoto.url, priya: priya.url, arjun: arjun.url, catalogue: catalogue.url };

export const subcategories = [
  { name: 'Dining Tables', image: s0.url }, { name: 'Centre & Coffee Tables', image: s1.url }, { name: 'Console Tables', image: s2.url },
  { name: 'Side & End Tables', image: s3.url }, { name: 'Nesting Tables', image: s4.url }, { name: 'Bedside Tables', image: s5.url },
  { name: 'Dressing Tables', image: s6.url }, { name: 'Bar Tables', image: s7.url }, { name: 'Office & Meeting Tables', image: s8.url },
];

export const signatureFinishes = ['Champagne Gold', 'Rose Gold', 'Silver', 'Black Titanium', 'Antique Brass', 'Bronze'];

export const specifications = [
  { name: 'Material', details: 'Premium Stainless Steel (SS 304 / SS 316)', highlight: 'Corrosion-resistant, high strength & long service life' },
  { name: 'Finish Technology', details: 'Advanced PVD (Physical Vapour Deposition)', highlight: 'Ultra-durable, scratch-resistant & colour-stable' },
  { name: 'Top Options', details: 'SS PVD, Toughened Glass, Natural / Engineered Stone, or Custom Tops', highlight: 'Multiple material choices to suit diverse spaces' },
  { name: 'Thickness', details: 'Top: 8 – 30 mm  |  Base: 1.5 – 3.0 mm (Customizable)', highlight: 'Optimized for strength, stability & a refined profile' },
  { name: 'Available Colours', details: '', highlight: 'Premium PVD colour range with a rich, consistent finish' },
  { name: 'Applications', details: 'Residential, Hospitality, Corporate, Retail, and Luxury Commercial Spaces', highlight: 'Versatile, elegant and built for high-traffic use' },
];
export const specColours = ['Champagne Gold', 'Brushed Gold', 'Rose Gold', 'Graphite Black', 'Titanium Grey'];

export const comparisonMaterials = [
  { name: 'SS PVD Tables', note: '(SteelX Decor)' }, { name: 'Stainless Steel', note: '(SS 304/316)' }, { name: 'Powder-Coated Metal', note: '' }, { name: 'Mild Steel', note: '' },
];
/** Ratings out of 5 per quality, in the column order above, copied from the reference screenshot. */
export const comparisonRows: { quality: string; cells: [number, string][] }[] = [
  { quality: 'Durability', cells: [[5, 'Exceptional & long-lasting'], [4, 'High & reliable'], [3, 'Moderate'], [3, 'Moderate']] },
  { quality: 'Scratch Resistance', cells: [[5, 'Excellent surface hardness'], [4, 'Good'], [3, 'Prone to scratches'], [2, 'Lower']] },
  { quality: 'Corrosion Resistance', cells: [[5, 'Outstanding (rust-free)'], [4, 'Very good'], [3, 'Fair (can chip & corrode)'], [1, 'Low (prone to rust)']] },
  { quality: 'Colour Longevity', cells: [[5, 'Fade-resistant for years'], [4, 'Long-lasting (natural finish)'], [3, 'Can fade or dull over time'], [2, 'Fades & shows wear']] },
  { quality: 'Maintenance', cells: [[5, 'Low (easy to clean)'], [4, 'Low'], [3, 'Moderate (needs gentle care)'], [2, 'High (requires regular care)']] },
  { quality: 'Premium Look', cells: [[5, 'Luxury, rich & modern'], [3, 'Sleek & contemporary'], [3, 'Clean but less premium'], [2, 'Industrial look']] },
];

export const applicationTabs = [
  { name: 'Residential', title: ['Statement Tables', 'for Modern Homes'], text: 'Bring sculptural elegance to living, dining, and entertainment spaces with SS PVD tables that blend artirsty and everyday functionality.', uses: ['Living Areas', 'Dining Spaces', 'Entertaining Zones'] },
  { name: 'Hospitality', title: ['Signature Tables', 'for Hotels & Restaurants'], text: 'Durable, refined SS PVD tables for lobbies, lounges, restaurants and suites that withstand heavy daily use.', uses: ['Lobbies', 'Restaurants', 'Lounges'] },
  { name: 'Retail', title: ['Display Tables', 'for Luxury Retail'], text: 'Elevate showrooms and boutiques with display and consultation tables that present products beautifully.', uses: ['Showrooms', 'Boutiques', 'Display Areas'] },
  { name: 'Commercial', title: ['Executive Tables', 'for Workspaces'], text: 'Meeting, boardroom and reception tables that bring a premium, lasting presence to corporate interiors.', uses: ['Boardrooms', 'Receptions', 'Offices'] },
];

export const processSteps = [
  { title: 'Consult & Define', text: 'Understand your space, style, and functional needs to shape the right solution.' },
  { title: 'Design & Visualise', text: 'Translate ideas into detailed designs and realistic visualisations for complete clarity.' },
  { title: 'Manufacture with PVD', text: 'Precision fabrication in stainless steel, finished with advanced PVD for lasting beauty and durability.' },
  { title: 'Deliver & Install', text: 'Careful delivery and expert installation for a seamless, premium finish.' },
];

export const tableFaqs = [
  { q: 'What is SS PVD, and why is it ideal for tables?', a: 'SS PVD (Physical Vapour Deposition) is a high-performance finish that enhances stainless steel with exceptional durability, scratch resistance, and a rich, long-lasting luxuious look.' },
  { q: 'Can I customize the size, finish, or design?', a: 'Yes. Sizes, tops, PVD finishes and base designs can be tailored to your project requirements.' },
  { q: 'How do I maintain and clean my table?', a: 'Wipe with a soft, dry or slightly damp microfiber cloth and mild soap; avoid abrasive cleaners and scouring pads.' },
  { q: 'What is the typical lead time for a custom table?', a: 'Lead time depends on the design, size and quantity; our team confirms it with your quotation.' },
];
