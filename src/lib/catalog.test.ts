import { describe, expect, it } from 'vitest';
import {
  CATEGORY_FILTERS,
  getAvailableProducts,
  getCatalog,
  getFeaturedHampers,
  parseCatalog,
} from './catalog';

const validProduct = {
  id: 'prod-test',
  slug: 'test-product',
  name: 'Test Mangga',
  category: 'makanan',
  tagline: 'Segar alami',
  description: 'Olahan mangga Indramayu',
  shelfLife: '14 hari',
  accent: 'mango',
  imageKey: 'manisan',
  variants: [{ label: '150g', priceIDR: 25000, inStock: true }],
};

describe('catalog module', () => {
  it('loads and validates products.json with all 6 Products', () => {
    const catalog = getCatalog();
    expect(catalog).toHaveLength(6);
    expect(catalog.every((p) => p.surfaceClass.startsWith('bg-'))).toBe(true);
    expect(getFeaturedHampers(catalog)?.category).toBe('hampers');
  });

  it('derives CATEGORY_FILTERS from canonical Categories', () => {
    expect(CATEGORY_FILTERS).toEqual(['semua', 'minuman', 'makanan', 'hampers']);
  });

  it('returns the available Products in display order', () => {
    expect(getAvailableProducts().map((product) => product.slug)).toEqual([
      'manisan-mangga-jar',
      'dodol-mangga-tradisional',
      'pie-mangga-khas-indramayu',
    ]);
  });

  it('rejects unknown Category values', () => {
    expect(() =>
      parseCatalog([{ ...validProduct, category: 'snack' }], () => ({})),
    ).toThrow(/unknown Category "snack"/);
  });

  it('rejects Products with empty Variants', () => {
    expect(() =>
      parseCatalog([{ ...validProduct, variants: [] }], () => ({})),
    ).toThrow(/must define at least one Variant/);
  });

  it('rejects Hampers without bundleItems', () => {
    expect(() =>
      parseCatalog([{ ...validProduct, category: 'hampers' }], () => ({})),
    ).toThrow(/must define non-empty "bundleItems"/);
  });

  it('rejects unknown accent tokens', () => {
    expect(() =>
      parseCatalog([{ ...validProduct, accent: '#EAA023' }], () => ({})),
    ).toThrow(/unknown accent token/);
  });

  it('rejects unknown imageKey via asset assertion', () => {
    expect(() =>
      parseCatalog([validProduct]),
    ).not.toThrow();

    expect(() =>
      parseCatalog([{ ...validProduct, imageKey: 'nonexistent' }]),
    ).toThrow(/Unknown Product imageKey/);
  });
});
