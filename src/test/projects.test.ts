import { describe, it, expect } from 'vitest';
import { completedProjects, filterProjects, projectStatistics } from '@/lib/projects';
import { cn } from '@/lib/utils';

describe('Projects reference data and filters', () => {
  it('keeps all six live projects visible in All Projects', () => { expect(filterProjects('All Projects')).toHaveLength(6); });
  it('filters Office without including other categories', () => { expect(filterProjects('Office').map(p => p.name)).toEqual(['Finastra']); });
  it('does not invent retail projects', () => { expect(filterProjects('Retail')).toEqual([]); expect(completedProjects).toHaveLength(6); });
  it('lists the past projects from the live site', () => { expect(completedProjects.map(p => p.name)).toEqual(['IndiaBulls', 'Amazon', 'Finastra', 'Doha Bank', 'Residence Villa', 'Commercial Space']); });
  it('uses the live site statistics', () => { expect(projectStatistics).toEqual({ delivered: 150, finishes: 6, sectors: 4 }); });
});
describe('Optional class-name regression', () => {
  it('accepts undefined while merging conflicting classes', () => { expect(cn('px-2', undefined, 'px-4')).toBe('px-4'); });
  it('returns a string for missing values', () => { expect(cn(undefined, false, null)).toBe(''); });
});