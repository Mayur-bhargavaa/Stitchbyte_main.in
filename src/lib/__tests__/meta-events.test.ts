import { describe, it, expect, vi, beforeEach } from 'vitest';
import { trackEvent, trackStrategyCallClick } from '../meta-events';

describe('tracking events', () => {
  const fbq = vi.fn();
  const gtag = vi.fn();
  beforeEach(() => {
    fbq.mockClear();
    gtag.mockClear();
    window.fbq = fbq;
    window.gtag = gtag;
  });

  it.each([
    ['Lead', 'generate_lead'],
    ['Contact', 'contact_click'],
    ['Schedule', 'schedule_call'],
  ] as const)('%s fires Meta standard event and GA4 %s', (event, ga4) => {
    trackEvent(event, 'evt-1', { source: 't' });
    expect(fbq).toHaveBeenCalledWith('track', event, { source: 't' }, { eventID: 'evt-1' });
    expect(gtag).toHaveBeenCalledWith('event', ga4, { source: 't' });
  });

  it('strategy call click is a custom event, never Schedule', () => {
    trackStrategyCallClick({ page: '/' });
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'StrategyCallClick', { page: '/' }, expect.objectContaining({ eventID: expect.any(String) }));
    expect(fbq).not.toHaveBeenCalledWith('track', 'Schedule', expect.anything(), expect.anything());
    expect(gtag).toHaveBeenCalledWith('event', 'strategy_call_click', { page: '/' });
  });

  it('does not throw when the pixel or gtag is blocked', () => {
    delete window.fbq;
    delete window.gtag;
    expect(() => trackEvent('Lead', 'x')).not.toThrow();
  });
});
