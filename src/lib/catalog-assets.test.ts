import { describe, expect, it } from 'vitest';
import products from '../data/products.json';
import { resolveProductAsset } from './catalog-assets';

describe('resolveProductAsset', () => {
  it('resolves every Product imageKey in prototype-products.json', () => {
    for (const product of products) {
      const asset = resolveProductAsset(product.imageKey);
      expect(asset).toBeDefined();
    }
  });

  it('resolves from a custom asset adapter and trims whitespace', () => {
    const stubAssets = { pie: { id: 'pie-stub' }, manisan: { id: 'manisan-stub' } };
    expect(resolveProductAsset(' pie ', stubAssets)).toEqual({ id: 'pie-stub' });
  });

  it('throws loudly for an unknown or empty imageKey', () => {
    const stubAssets = { pie: { id: 'pie-stub' } };
    expect(() => resolveProductAsset('mangga-unknown', stubAssets)).toThrow(
      /Unknown Product imageKey "mangga-unknown"/,
    );
    expect(() => resolveProductAsset('', stubAssets)).toThrow(/Unknown Product imageKey/);
  });

  it('does not fall back to prototype pollution keys', () => {
    const stubAssets = { pie: { id: 'pie-stub' } };
    expect(() => resolveProductAsset('toString', stubAssets)).toThrow(/Unknown Product imageKey/);
  });
});
