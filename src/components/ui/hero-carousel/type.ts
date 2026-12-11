import type { HeroCarouselAlign } from '@/lib/hero-carousel';

/**
 * Props for `HeroCarousel`.
 *
 * The carousel is headless-friendly: each child of the default slot is one
 * slide, and slides receive their own markup. With zero slides nothing is
 * rendered. With a single slide the dots and arrows are hidden and autoplay
 * is disabled. Autoplay is also disabled whenever the visitor prefers
 * reduced motion.
 */
export interface HeroCarouselProps {
  /**
   * Autoplay delay in ms, or `false` to disable it. Ignored when there is
   * at most one slide or the visitor prefers reduced motion.
   * Default: 6000.
   */
  autoplay?: number | false;
  /** Loop from the last slide back to the first. Default: true. */
  loop?: boolean;
  /** How slides are aligned inside the viewport. Default: 'start'. */
  align?: HeroCarouselAlign;
  /** Allow free dragging without snapping. Default: false. */
  dragFree?: boolean;
  /** Render the previous/next buttons. Hidden on viewports below `sm`. Default: true. */
  showControls?: boolean;
  /** Render the dot indicators. Default: true. */
  showDots?: boolean;
  /**
   * Where the dots sit: over the slides or in a strip below them.
   * Default: 'overlay'.
   */
  dotsPosition?: 'overlay' | 'below';
  /**
   * Pause autoplay while the pointer is over the carousel. Autoplay always
   * pauses while focus is inside the carousel. Default: true.
   */
  pauseOnHover?: boolean;
  /** Extra classes for the root element, e.g. to set the carousel height. Default: ''. */
  className?: string;
  /** Accessible name for the carousel region. Default: 'Hero carousel'. */
  label?: string;
}

export type { HeroCarouselAlign };
