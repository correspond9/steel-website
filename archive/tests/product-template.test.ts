import { describe, expect, it } from 'vitest';
import { product, seatingOptions, finishes } from '@/lib/product-template';

describe('Aurelia reference specifications', () => {
  it('uses the reference price', () => { expect(product.price).toBe(3490); });
  it('offers the three reference seating diameters', () => {
    expect(seatingOptions).toEqual([{ seats: 6, diameterMm: 1500 }, { seats: 8, diameterMm: 1800 }, { seats: 10, diameterMm: 2000 }]);
  });
  it('uses the reference height and base diameter', () => {
    expect(product.heightMm).toBe(750); expect(product.baseDiameterMm).toBe(820);
  });
  it('offers exactly the five reference finishes', () => {
    expect(finishes.map(f => f.name)).toEqual(['Champagne Gold', 'Rose Gold', 'Silver', 'Black Titanium', 'Bronze']);
  });
});