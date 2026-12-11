import type { EmblaOptionsType } from 'embla-carousel';
import type { AutoplayOptionsType } from 'embla-carousel-autoplay';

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

export type AutoplayOptions = Pick<
  AutoplayOptionsType,
  'delay' | 'stopOnInteraction' | 'stopOnMouseEnter' | 'stopOnFocusIn'
>;

export interface AutoplayPauseInput {
  pauseOnHover?: boolean;
}

/**
 * Translate the resolved carousel config into options for the autoplay
 * plugin, or `null` when autoplay should not run at all (disabled by the
 * caller or by reduced motion). Autoplay always pauses while focus is
 * inside the carousel; the hover pause is opt-out.
 */
export function resolveAutoplayOptions(
  config: ResolvedHeroCarouselConfig,
  { pauseOnHover = true }: AutoplayPauseInput = {},
): AutoplayOptions | null {
  if (typeof config.autoplayDelay !== 'number') return null;

  return {
    delay: config.autoplayDelay,
    stopOnInteraction: false,
    stopOnMouseEnter: pauseOnHover,
    stopOnFocusIn: true,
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

export interface CarouselControlStateInput {
  slideCount: number;
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

export interface CarouselControlState {
  prevDisabled: boolean;
  nextDisabled: boolean;
}

/**
 * Fold Embla's own scroll capability into arrow disabled state. Embla is
 * the source of truth for boundaries (it accounts for align, dragFree and
 * looping); this only adds the rule that a carousel with nothing to scroll
 * disables both arrows.
 */
export function getCarouselControlState({
  slideCount,
  canScrollPrev,
  canScrollNext,
}: CarouselControlStateInput): CarouselControlState {
  if (slideCount <= 1) return { prevDisabled: true, nextDisabled: true };

  return { prevDisabled: !canScrollPrev, nextDisabled: !canScrollNext };
}

export type CarouselKeyboardAction = 'prev' | 'next' | null;

/** Map a keydown key to the carousel action it should trigger. */
export function getKeyboardAction(key: string): CarouselKeyboardAction {
  if (key === 'ArrowLeft') return 'prev';
  if (key === 'ArrowRight') return 'next';
  return null;
}
