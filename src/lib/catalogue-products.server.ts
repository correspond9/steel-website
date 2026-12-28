import data from './catalogue-products.json';
/** [designId, designName, "collection/category/sub", baseSlug]; colour page slug = `${colour}-ss-pvd-${baseSlug}`. */
type Raw = [string, string, string, string];
const rows = data as Raw[];
export const finishes = [{ key: 'gold', label: 'Gold' }, { key: 'rose-gold', label: 'Rose Gold' }, { key: 'silver', label: 'Silver' }] as const;
export type ProductPage = { id: string; name: string; path: string; finish: string; finishKey: string; slug: string };
export function findProductPage(path: string, slug: string): ProductPage | null {
  const f = finishes.find((x) => slug.startsWith(`${x.key}-ss-pvd-`));
  if (!f) return null;
  const base = slug.slice(`${f.key}-ss-pvd-`.length);
  const r = rows.find((x) => x[2] === path && x[3] === base);
  return r ? { id: r[0], name: r[1], path: r[2], finish: f.label, finishKey: f.key, slug: base } : null;
}
export const designsIn = (path: string) => rows.filter((r) => r[2] === path).map((r) => ({ id: r[0], name: r[1], slug: r[3] }));
export const productCount = () => rows.length;
