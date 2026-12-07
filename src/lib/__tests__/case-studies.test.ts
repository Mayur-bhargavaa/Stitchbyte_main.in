import { describe, it, expect } from 'vitest';
import { numbersPublic, publicBeforeAfter, studyService } from '../case-studies';

const ba = [
  { label: 'Leads', before: '12', after: '41', period: 'Jan-Mar 2026' },
  { label: 'CPL', before: 'Rs 480', after: 'Rs 190', period: 'Jan-Mar 2026' },
  { label: 'ROAS', before: '1.2', after: '3.1', period: 'Jan-Mar 2026' },
  { label: 'Extra', before: '1', after: '2', period: '' },
];

describe('case study rules', () => {
  it('derives the service for studies saved before the field existed', () => {
    expect(studyService({ category: 'performance' })).toBe('ads');
    expect(studyService({ category: 'seo' })).toBe('websites');
    expect(studyService({ category: 'performance', service: 'design' })).toBe('design');
  });

  it('shows no numbers until the client approved them', () => {
    expect(numbersPublic({})).toBe(false);
    expect(publicBeforeAfter({ beforeAfter: ba })).toEqual([]);
    expect(publicBeforeAfter({ numbersApproved: false, beforeAfter: ba })).toEqual([]);
  });

  it('shows at most three before/after numbers once approved', () => {
    expect(publicBeforeAfter({ numbersApproved: true, beforeAfter: ba })).toHaveLength(3);
  });
});
