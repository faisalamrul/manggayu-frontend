import type { HeroCarouselAlign } from '@/lib/hero-carousel';

export interface HeroCarouselProps {
  /** Autoplay delay in ms, or `false` to disable it. Default: 6000. */
  autoplay?: number | false;
  /** Loop from the last slide back to the first. Default: true. */
  loop?: boolean;
  /** How slides are aligned inside the viewport. Default: 'start'. */
  align?: HeroCarouselAlign;
  /** Allow free dragging without snapping. Default: false. */
  dragFree?: boolean;
  /** Render the previous/next buttons. Default: true. */
  showControls?: boolean;
  /** Render the dot indicators. Default: true. */
  showDots?: boolean;
  /** Pause autoplay while the pointer is over the carousel. Default: true. */
  pauseOnHover?: boolean;
  /** Pause autoplay while focus is inside the carousel. Default: true. */
  pauseOnFocus?: boolean;
  /** Extra classes for the root element. */
  className?: string;
  /** Accessible name for the carousel region. */
  label?: string;
}

export type { HeroCarouselAlign };
