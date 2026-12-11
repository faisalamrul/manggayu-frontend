import { describe, expect, it } from 'vitest';
import {
  getCarouselChromeState,
  getCarouselControlState,
  getKeyboardAction,
  resolveAutoplayOptions,
  resolveHeroCarouselConfig,
} from './hero-carousel';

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

describe('resolveAutoplayOptions', () => {
  it('returns null when autoplay is disabled', () => {
    expect(resolveAutoplayOptions(resolveHeroCarouselConfig({ autoplay: false }))).toBeNull();
  });

  it('returns null when reduced motion turns autoplay off', () => {
    expect(resolveAutoplayOptions(resolveHeroCarouselConfig({}, true))).toBeNull();
  });

  it('uses the resolved delay and pauses on hover and focus by default', () => {
    expect(resolveAutoplayOptions(resolveHeroCarouselConfig({ autoplay: 3000 }))).toEqual({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
    });
  });

  it('drops the hover pause when it is turned off', () => {
    expect(resolveAutoplayOptions(resolveHeroCarouselConfig(), { pauseOnHover: false })).toEqual({
      delay: 6000,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      stopOnFocusIn: true,
    });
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

describe('getCarouselControlState', () => {
  it('disables both arrows when there are no slides', () => {
    expect(getCarouselControlState({ selectedIndex: 0, slideCount: 0 })).toEqual({
      prevDisabled: true,
      nextDisabled: true,
    });
  });

  it('disables both arrows for a single slide', () => {
    expect(getCarouselControlState({ selectedIndex: 0, slideCount: 1 })).toEqual({
      prevDisabled: true,
      nextDisabled: true,
    });
  });

  it('keeps both arrows enabled when looping', () => {
    expect(getCarouselControlState({ selectedIndex: 0, slideCount: 3, loop: true })).toEqual({
      prevDisabled: false,
      nextDisabled: false,
    });
    expect(getCarouselControlState({ selectedIndex: 2, slideCount: 3, loop: true })).toEqual({
      prevDisabled: false,
      nextDisabled: false,
    });
  });

  it('keeps both arrows enabled in the middle without looping', () => {
    expect(getCarouselControlState({ selectedIndex: 1, slideCount: 3, loop: false })).toEqual({
      prevDisabled: false,
      nextDisabled: false,
    });
  });

  it('disables the previous arrow on the first slide without looping', () => {
    expect(getCarouselControlState({ selectedIndex: 0, slideCount: 3, loop: false })).toEqual({
      prevDisabled: true,
      nextDisabled: false,
    });
  });

  it('disables the next arrow on the last slide without looping', () => {
    expect(getCarouselControlState({ selectedIndex: 2, slideCount: 3, loop: false })).toEqual({
      prevDisabled: false,
      nextDisabled: true,
    });
  });
});

describe('getKeyboardAction', () => {
  it('maps the left arrow to the previous slide', () => {
    expect(getKeyboardAction('ArrowLeft')).toBe('prev');
  });

  it('maps the right arrow to the next slide', () => {
    expect(getKeyboardAction('ArrowRight')).toBe('next');
  });

  it('ignores other keys', () => {
    expect(getKeyboardAction('Enter')).toBeNull();
    expect(getKeyboardAction('Tab')).toBeNull();
  });
});
