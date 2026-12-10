import { describe, expect, it } from 'vitest';
import { createCatalogCarousel, type CarouselSlideRef } from './catalog-carousel';

const slides: CarouselSlideRef[] = [
  { category: 'minuman' },
  { category: 'makanan' },
  { category: 'makanan' },
  { category: 'hampers' },
];

describe('createCatalogCarousel', () => {
  it('starts at index 0 with all slides visible under semua', () => {
    const carousel = createCatalogCarousel(slides);
    expect(carousel.getState()).toEqual({
      activeCategory: 'semua',
      activeVisibleIndex: 0,
      visibleIndices: [0, 1, 2, 3],
      activeSlideIndex: 0,
    });
  });

  it('wraps next() and prev() cleanly across visible slides', () => {
    const carousel = createCatalogCarousel(slides);
    expect(carousel.prev().activeSlideIndex).toBe(3);
    expect(carousel.next().activeSlideIndex).toBe(0);
    expect(carousel.goTo(2).activeSlideIndex).toBe(2);
    expect(carousel.goTo(-1).activeSlideIndex).toBe(3);
  });

  it('filters visibleIndices by Category and resets activeVisibleIndex to 0', () => {
    const carousel = createCatalogCarousel(slides);
    carousel.goTo(3);

    const filtered = carousel.setCategory('makanan');
    expect(filtered).toEqual({
      activeCategory: 'makanan',
      activeVisibleIndex: 0,
      visibleIndices: [1, 2],
      activeSlideIndex: 1,
    });

    expect(carousel.next().activeSlideIndex).toBe(2);
    expect(carousel.next().activeSlideIndex).toBe(1);
  });

  it('handles empty slide lists or empty Category matches without NaN', () => {
    const carousel = createCatalogCarousel([{ category: 'minuman' }]);
    const empty = carousel.setCategory('hampers');
    expect(empty).toEqual({
      activeCategory: 'hampers',
      activeVisibleIndex: 0,
      visibleIndices: [],
      activeSlideIndex: null,
    });
    expect(carousel.next().activeSlideIndex).toBeNull();
  });
});
