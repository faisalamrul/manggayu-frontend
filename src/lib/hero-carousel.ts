import type { EmblaOptionsType } from 'embla-carousel';

export type HeroCarouselAlign = 'start' | 'center' | 'end';

export interface HeroCarouselConfigInput {
  loop?: boolean;
  align?: HeroCarouselAlign;
  dragFree?: boolean;
  autoplay?: number | false;
}

export interface ResolvedHeroCarouselConfig {
  embla: EmblaOptionsType;
  autoplayDelay: number | false;
}

export const DEFAULT_AUTOPLAY_DELAY = 6000;

/**
 * Merge the component's raw options with defaults and fold in the user's
 * motion preference. Autoplay is always disabled when reduced motion is
 * requested, regardless of what the caller passed.
 */
export function resolveHeroCarouselConfig(
  input: HeroCarouselConfigInput = {},
  prefersReducedMotion = false,
): ResolvedHeroCarouselConfig {
  const {
    loop = true,
    align = 'start',
    dragFree = false,
    autoplay = DEFAULT_AUTOPLAY_DELAY,
  } = input;

  return {
    embla: {
      loop,
      align,
      dragFree,
      ...(prefersReducedMotion ? { duration: 0 } : {}),
    },
    autoplayDelay: prefersReducedMotion ? false : autoplay,
  };
}

export interface CarouselChromeState {
  shouldRender: boolean;
  showControls: boolean;
  showDots: boolean;
  autoplayEnabled: boolean;
}

/**
 * Decide which chrome makes sense for a given number of slides. With no
 * slides there is nothing to render, and with a single slide every control
 * (dots, arrows, autoplay) would be useless.
 */
export function getCarouselChromeState(slideCount: number): CarouselChromeState {
  if (slideCount <= 0) {
    return { shouldRender: false, showControls: false, showDots: false, autoplayEnabled: false };
  }

  if (slideCount === 1) {
    return { shouldRender: true, showControls: false, showDots: false, autoplayEnabled: false };
  }

  return { shouldRender: true, showControls: true, showDots: true, autoplayEnabled: true };
}
