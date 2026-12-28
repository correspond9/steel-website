import dining from '@/assets/aurelia-dining-reference.jpg.asset.json';
import base from '@/assets/aurelia-base-reference.jpg.asset.json';
import marble from '@/assets/aurelia-marble-reference.jpg.asset.json';
import room from '@/assets/aurelia-room-reference.jpg.asset.json';
import residential from '@/assets/aurelia-residential-reference.jpg.asset.json';
import milan from '@/assets/aurelia-milan-reference.jpg.asset.json';
import london from '@/assets/aurelia-london-reference.jpg.asset.json';
import consoleTable from '@/assets/aurelia-console-reference.jpg.asset.json';
import coffee from '@/assets/aurelia-coffee-reference.jpg.asset.json';
import side from '@/assets/aurelia-side-reference.jpg.asset.json';
import bar from '@/assets/aurelia-bar-reference.jpg.asset.json';
import isabella from '@/assets/isabella-reference.jpg.asset.json';
import daniel from '@/assets/daniel-reference.jpg.asset.json';

export const product = {
  name: 'DT-001 Aurelia Dining Table', price: 3490, heightMm: 750, baseDiameterMm: 820,
  description: 'A sculptural dining table that unites timeless marble with the modern luxury of SS PVD. The Aurelia’s flowing, twisted base in Champagne Gold brings a bold yet elegant presence to any dining space.',
};
export const finishes = [
  { name: 'Champagne Gold', key: 'champagne' }, { name: 'Rose Gold', key: 'rose' },
  { name: 'Silver', key: 'silver' }, { name: 'Black Titanium', key: 'titanium' }, { name: 'Bronze', key: 'bronze' },
];
export const seatingOptions = [
  { seats: 6, diameterMm: 1500 }, { seats: 8, diameterMm: 1800 }, { seats: 10, diameterMm: 2000 },
];
export const gallery = [
  { url: dining.url, alt: 'Aurelia dining table with a sculptural Champagne Gold base' },
  { url: marble.url, alt: 'Natural white marble tabletop with gold veining' },
  { url: base.url, alt: 'Close-up of the twisted stainless steel PVD base' },
  { url: marble.url, alt: 'Round Aurelia marble tabletop' },
  { url: room.url, alt: 'Aurelia dining table in a complete dining setting' },
];
export const photos = { dining: dining.url, base: base.url, marble: marble.url, room: room.url, residential: residential.url, milan: milan.url, london: london.url, isabella: isabella.url, daniel: daniel.url };
export const relatedProducts = [
  { name: 'Aurelia Console Table', code: 'CT-001', image: consoleTable.url },
  { name: 'Aurelia Coffee Table', code: 'CF-001', image: coffee.url },
  { name: 'Aurelia Side Table', code: 'ST-001', image: side.url },
  { name: 'Aurelia Bar Table', code: 'BT-001', image: bar.url },
];
export const productFaqs = [
  ['How durable is the SS PVD finish?', 'Highly durable, scratch- and corrosion-resistant, with a long-lasting luxury sheen.'],
  ['How should I care for the marble top?', 'Use a soft, damp cloth and a pH-neutral cleaner. Avoid acidic, abrasive, or harsh chemicals.'],
  ['Can I customize the table?', 'Yes. You can personalize the tabletop marble, SS PVD finish (e.g., Champagne Gold, Rose Gold, Silver, Black Titanium, Bronze), and size to suit your space.'],
  ['What is the lead time?', 'Typically 3–5 weeks, depending on customization and order volume.'],
  ['Do you offer shipping, and where do you deliver?', 'Yes. We provide insured, white-glove shipping across major cities and select international locations.'],
  ['Is installation included?', 'Yes. Professional installation and placement are included with delivery for a seamless experience.'],
  ['What maintenance does it require?', 'Minimal. Regular dusting and gentle cleaning are enough to keep the SS PVD finish and marble looking pristine for years.'],
];