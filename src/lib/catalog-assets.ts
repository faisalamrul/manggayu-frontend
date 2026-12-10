import type { ImageMetadata } from 'astro';
import dodol from '../assets/dodol.jpeg';
import manisan from '../assets/manisan.jpeg';
import pie from '../assets/pie.jpeg';

const PRODUCT_ASSETS = {
  dodol,
  manisan,
  pie,
} as const satisfies Record<string, ImageMetadata>;

export type ProductImageKey = keyof typeof PRODUCT_ASSETS;

/**
 * Resolve a Product's imageKey to its bundled Astro ImageMetadata.
 * Throws loudly when an unknown key is passed so broken mappings fail in build/tests.
 */
export function resolveProductAsset<T = ImageMetadata>(
  imageKey: string,
  assets: Record<string, T> = PRODUCT_ASSETS as unknown as Record<string, T>,
): T {
  const key = imageKey.trim();
  if (!key || !Object.prototype.hasOwnProperty.call(assets, key)) {
    const known = Object.keys(assets).join(', ');
    throw new Error(`Unknown Product imageKey "${imageKey}". Expected one of: ${known}`);
  }
  return assets[key];
}
