import { describe, expect, it } from 'vitest';
import { getCarouselChromeState, resolveHeroCarouselConfig } from './hero-carousel';

describe('resolveHeroCarouselConfig', () => {
  it('applies sensible defaults', () => {
    expect(resolveHeroCarouselConfig()).toEqual({
      embla: { loop: true, align: 'start', dragFree: false },
      autoplayDelay: 6000,
    });
  });

  it('passes through embla options', () => {
    expect(resolveHeroCarouselConfig({ loop: false, align: 'center', dragFree: true }).embla).toEqual(
      { loop: false, align: 'center', dragFree: true },
    );
  });

  it('keeps an explicit autoplay delay', () => {
    expect(resolveHeroCarouselConfig({ autoplay: 2500 }).autoplayDelay).toBe(2500);
  });

  it('supports disabling autoplay', () => {
    expect(resolveHeroCarouselConfig({ autoplay: false }).autoplayDelay).toBe(false);
  });

  it('always disables autoplay when reduced motion is preferred', () => {
    expect(resolveHeroCarouselConfig({ autoplay: 2500 }, true).autoplayDelay).toBe(false);
  });

  it('removes the transition duration when reduced motion is preferred', () => {
    expect(resolveHeroCarouselConfig({}, true).embla.duration).toBe(0);
    expect(resolveHeroCarouselConfig({}, false).embla.duration).toBeUndefined();
  });
});

describe('getCarouselChromeState', () => {
  it('renders nothing when there are no slides', () => {
    expect(getCarouselChromeState(0)).toEqual({
      shouldRender: false,
      showControls: false,
      showDots: false,
      autoplayEnabled: false,
    });
  });

  it('hides chrome and autoplay for a single slide', () => {
    expect(getCarouselChromeState(1)).toEqual({
      shouldRender: true,
      showControls: false,
      showDots: false,
      autoplayEnabled: false,
    });
  });

  it('shows full chrome for multiple slides', () => {
    expect(getCarouselChromeState(3)).toEqual({
      shouldRender: true,
      showControls: true,
      showDots: true,
      autoplayEnabled: true,
    });
  });
});
