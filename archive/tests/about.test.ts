import { describe, expect, it } from 'vitest';
import { companyProfile, defaultDimensions, changeDimension } from '@/lib/about';

describe('About Us reference company profile', () => {
  it('preserves the established year shown in the supplied reference', () => {
    expect(companyProfile.established).toBe(2020);
  });
  it('preserves the company location shown in the supplied reference', () => {
    expect(companyProfile.city).toBe('Mumbai');
    expect(companyProfile.country).toBe('India');
  });
});

describe('About Us technical customization', () => {
  it('uses the 1600 mm diameter from the reference', () => {
    expect(defaultDimensions.diameter).toBe(1600);
  });
  it('uses the 900 mm width from the reference', () => {
    expect(defaultDimensions.width).toBe(900);
  });
  it('uses the 750 mm height from the reference', () => {
    expect(defaultDimensions.height).toBe(750);
  });
  it('adjusts dimensions without accepting a nonpositive or invalid result', () => {
    expect(changeDimension(1600, 50)).toBe(1650);
    expect(changeDimension(900, -50)).toBe(850);
    expect(changeDimension(50, -50)).toBe(50);
    expect(changeDimension(750, Number.NaN)).toBe(750);
  });
});