import { describe, it, expect } from 'vitest';
import { completedProjects, filterProjects, projectStatistics } from '@/lib/projects';
import { cn } from '@/lib/utils';

describe('Projects reference data and filters', () => {
  it('keeps all five reference projects visible in All Projects', () => { expect(filterProjects('All Projects')).toHaveLength(5); });
  it('filters Office without including other categories', () => { expect(filterProjects('Office').map(p => p.name)).toEqual(['Helix Executive Office']); });
  it('does not invent retail projects', () => { expect(filterProjects('Retail')).toEqual([]); expect(completedProjects).toHaveLength(5); });
  it('preserves the three screenshot statistics', () => { expect(projectStatistics).toEqual({ delivered: 250, finishes: 6, sectors: 4 }); });
});
describe('Optional class-name regression', () => {
  it('accepts undefined while merging conflicting classes', () => { expect(cn('px-2', undefined, 'px-4')).toBe('px-4'); });
  it('returns a string for missing values', () => { expect(cn(undefined, false, null)).toBe(''); });
});