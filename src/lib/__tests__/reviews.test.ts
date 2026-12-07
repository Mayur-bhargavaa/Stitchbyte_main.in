import { describe, it, expect } from 'vitest';
import { formatName, hasFigureClaim, isPublishable, normalizeReview, publicReviews, safeCaseStudyUrl, DEFAULT_REVIEWS } from '../reviews';

const base = { name: 'Asha Rao', reviewText: 'Great team.', rating: 5 };

describe('reviews rules', () => {
  it('fixes lowercase names but keeps mixed case', () => {
    expect(formatName('rohit sharma')).toBe('Rohit Sharma');
    expect(formatName("amit d'souza")).toBe("Amit D'Souza");
    expect(formatName('Sarah McDonald')).toBe('Sarah McDonald');
  });

  it('detects figures but not durations', () => {
    expect(hasFigureClaim('40% more checkout conversions')).toBe(true);
    expect(hasFigureClaim('148 % more traffic')).toBe(true);
    expect(hasFigureClaim('2x the leads')).toBe(true);
    expect(hasFigureClaim('done in 3 weeks, live in 24 hours')).toBe(false);
  });

  it('holds back a figure without a case study, shows it with one', () => {
    const claim = { ...base, reviewText: 'Conversions rose 40% after launch.' };
    expect(isPublishable(normalizeReview(claim))).toBe(false);
    expect(isPublishable(normalizeReview({ ...claim, caseStudyUrl: '/marketing/basikali-performance-marketing' }))).toBe(true);
  });

  it('hides a review only when permission is explicitly false', () => {
    expect(isPublishable(normalizeReview(base))).toBe(true);
    expect(isPublishable(normalizeReview({ ...base, permissionGranted: false }))).toBe(false);
  });

  it('accepts only site paths and https links as case study URLs', () => {
    expect(safeCaseStudyUrl('/marketing/x')).toBe('/marketing/x');
    expect(safeCaseStudyUrl('https://example.com/a')).toBe('https://example.com/a');
    expect(safeCaseStudyUrl('//evil.com')).toBe('');
    expect(safeCaseStudyUrl('javascript:alert(1)')).toBe('');
  });

  it('publicReviews filters and never shows verified unless confirmed', () => {
    const out = publicReviews([{ ...base }, { name: '', reviewText: 'x' }, { ...base, permissionGranted: false }]);
    expect(out).toHaveLength(1);
    expect(out[0].isVerified).toBe(false);
  });

  it('default reviews pass every rule', () => {
    expect(DEFAULT_REVIEWS.every(isPublishable)).toBe(true);
  });
});
