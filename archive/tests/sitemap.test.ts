import { describe, expect, it } from 'vitest';
import { categoriesOf, findSubcategory, sitemap } from '@/lib/sitemap';

describe('Site hierarchy from the catalogue sheet', () => {
  it('has all 136 subcategories', () => { expect(sitemap).toHaveLength(136); });
  it('splits into 19 furniture and 5 architectural categories', () => {
    expect(categoriesOf('ss-pvd-furniture')).toHaveLength(19);
    expect(categoriesOf('ss-pvd-architectural')).toHaveLength(5);
  });
  it('places Dining Tables under furniture / tables', () => { expect(findSubcategory('ss-pvd-furniture', 'tables', 'dining-tables')?.code).toBe('DT'); });
});
