import type { Category, CategoryFilter } from './catalog';

export interface CarouselSlideRef {
  category: Category;
}

export interface CarouselState {
  activeCategory: CategoryFilter;
  activeVisibleIndex: number;
  visibleIndices: readonly number[];
  activeSlideIndex: number | null;
}

function computeVisibleIndices(
  slides: readonly CarouselSlideRef[],
  category: CategoryFilter,
): readonly number[] {
  const indices: number[] = [];
  for (let i = 0; i < slides.length; i++) {
    if (category === 'semua' || slides[i].category === category) {
      indices.push(i);
    }
  }
  return indices;
}

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

function buildState(
  slides: readonly CarouselSlideRef[],
  activeCategory: CategoryFilter,
  requestedVisibleIndex: number,
): CarouselState {
  const visibleIndices = computeVisibleIndices(slides, activeCategory);
  const activeVisibleIndex = wrapIndex(requestedVisibleIndex, visibleIndices.length);
  const activeSlideIndex =
    visibleIndices.length > 0 ? visibleIndices[activeVisibleIndex] : null;

  return {
    activeCategory,
    activeVisibleIndex,
    visibleIndices,
    activeSlideIndex,
  };
}

/**
 * Pure state machine for catalog carousel navigation and Category filtering.
 * Keeps index wrapping and visible dot/slide synchronization DOM-free and testable.
 */
export function createCatalogCarousel(
  slides: readonly CarouselSlideRef[],
  initialCategory: CategoryFilter = 'semua',
) {
  let state = buildState(slides, initialCategory, 0);

  return {
    getState(): CarouselState {
      return state;
    },
    goTo(visibleIndex: number): CarouselState {
      state = buildState(slides, state.activeCategory, visibleIndex);
      return state;
    },
    next(): CarouselState {
      return this.goTo(state.activeVisibleIndex + 1);
    },
    prev(): CarouselState {
      return this.goTo(state.activeVisibleIndex - 1);
    },
    setCategory(category: CategoryFilter): CarouselState {
      state = buildState(slides, category, 0);
      return state;
    },
  };
}
