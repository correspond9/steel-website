import { describe, expect, it } from 'vitest';
import { designsIn, findProductPage, productCount } from '@/lib/catalogue-products.server';
import { sitemap } from '@/lib/sitemap';

describe('Product pages from the Catalogue sheet', () => {
  it('has all 6,800 designs', () => { expect(productCount()).toBe(6800); });
  it('every design belongs to a subcategory in the sitemap', () => {
    const paths = new Set(sitemap.map((r) => `${r.collection}/${r.categorySlug}/${r.slug}`));
    for (const r of sitemap) expect(designsIn(`${r.collection}/${r.categorySlug}/${r.slug}`).length).toBeGreaterThan(0);
    expect(paths.size).toBe(136);
  });
  it('resolves gold, rose gold and silver pages for DT-001', () => {
    const p = 'ss-pvd-furniture/tables/dining-tables';
    expect(findProductPage(p, 'gold-ss-pvd-pedestal-dining-table-4-seater-round-marble-top')?.id).toBe('DT-001');
    expect(findProductPage(p, 'rose-gold-ss-pvd-pedestal-dining-table-4-seater-round-marble-top')?.finish).toBe('Rose Gold');
    expect(findProductPage(p, 'silver-ss-pvd-pedestal-dining-table-4-seater-round-marble-top')?.finish).toBe('Silver');
    expect(findProductPage(p, 'bronze-ss-pvd-nope')).toBeNull();
  });
});
