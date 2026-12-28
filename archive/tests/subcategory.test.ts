import { describe, expect, it } from 'vitest';
import { filterTables } from '@/lib/subcategory';

describe('Dining tables filters', () => {
  it('shows all eight tables with no filter', () => { expect(filterTables({})).toHaveLength(8); });
  it('keeps only tables matching every chosen filter', () => {
    expect(filterTables({ shape: 'Round', finish: 'Brushed Gold' }).map((t) => t.code)).toEqual(['DT-003']);
  });
  it('sorts by name when asked', () => { expect(filterTables({}, 'Name A–Z')[0]?.name).toBe('Arc Dining Table'); });
});
