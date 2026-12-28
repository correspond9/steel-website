import { describe, expect, it } from 'vitest';
import { comparisonRows, subcategories } from '@/lib/category';

describe('Tables category reference content', () => {
  it('rates SS PVD tables 5 of 5 for every quality, as in the comparison screenshot', () => {
    expect(comparisonRows.every((row) => row.cells[0]?.[0] === 5)).toBe(true);
  });
  it('lists the nine table subcategories from the screenshot', () => {
    expect(subcategories).toHaveLength(9);
  });
});
