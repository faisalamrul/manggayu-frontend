import rawProducts from '../data/products.json';
import { resolveProductAsset } from './catalog-assets';
import type { Variant } from './order-inquiry';

export const CATEGORIES = ['minuman', 'makanan', 'hampers'] as const;
export type Category = (typeof CATEGORIES)[number];
export type CategoryFilter = 'semua' | Category;

export const CATEGORY_FILTERS: readonly CategoryFilter[] = ['semua', ...CATEGORIES];

const ACCENT_SURFACE_CLASSES = {
  mango: 'bg-mango-gold/15',
  forest: 'bg-forest-green/10',
  terracotta: 'bg-terracotta/15',
} as const;

export type AccentToken = keyof typeof ACCENT_SURFACE_CLASSES;

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  shelfLife: string;
  accent: AccentToken;
  surfaceClass: string;
  imageKey: string;
  variants: readonly Variant[];
  bundleItems?: readonly string[];
}

function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && (CATEGORIES as readonly string[]).includes(value);
}

function isAccentToken(value: unknown): value is AccentToken {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(ACCENT_SURFACE_CLASSES, value);
}

function assertNonEmptyString(value: unknown, field: string, context: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Invalid ${context}: "${field}" must be a non-empty string`);
  }
  return value.trim();
}

function parseVariant(raw: unknown, productId: string, idx: number): Variant {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Invalid Product "${productId}": variant[${idx}] must be an object`);
  }
  const v = raw as Record<string, unknown>;
  const label = assertNonEmptyString(v.label, 'label', `Product "${productId}" variant[${idx}]`);
  if (typeof v.priceIDR !== 'number' || !Number.isFinite(v.priceIDR) || v.priceIDR < 0) {
    throw new Error(`Invalid Product "${productId}" variant[${idx}]: "priceIDR" must be a non-negative number`);
  }
  if (typeof v.inStock !== 'boolean') {
    throw new Error(`Invalid Product "${productId}" variant[${idx}]: "inStock" must be a boolean`);
  }
  return { label, priceIDR: v.priceIDR, inStock: v.inStock };
}

/** Validate raw catalog entries against Product, Category, Variant, and Hampers invariants. */
export function parseCatalog(
  entries: readonly unknown[],
  assertAsset: (imageKey: string) => unknown = resolveProductAsset,
): readonly Product[] {
  return entries.map((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      throw new Error(`Invalid catalog entry at index ${idx}: expected object`);
    }
    const r = entry as Record<string, unknown>;
    const id = assertNonEmptyString(r.id, 'id', `catalog[${idx}]`);
    const slug = assertNonEmptyString(r.slug, 'slug', `Product "${id}"`);
    const name = assertNonEmptyString(r.name, 'name', `Product "${id}"`);

    if (!isCategory(r.category)) {
      throw new Error(`Invalid Product "${id}": unknown Category "${String(r.category)}"`);
    }
    if (!isAccentToken(r.accent)) {
      throw new Error(`Invalid Product "${id}": unknown accent token "${String(r.accent)}"`);
    }

    const tagline = assertNonEmptyString(r.tagline, 'tagline', `Product "${id}"`);
    const description = assertNonEmptyString(r.description, 'description', `Product "${id}"`);
    const shelfLife = assertNonEmptyString(r.shelfLife, 'shelfLife', `Product "${id}"`);
    const imageKey = assertNonEmptyString(r.imageKey, 'imageKey', `Product "${id}"`);
    assertAsset(imageKey);

    if (!Array.isArray(r.variants) || r.variants.length === 0) {
      throw new Error(`Invalid Product "${id}": must define at least one Variant`);
    }
    const variants = r.variants.map((v, vIdx) => parseVariant(v, id, vIdx));

    let bundleItems: readonly string[] | undefined;
    if (r.category === 'hampers') {
      if (!Array.isArray(r.bundleItems) || r.bundleItems.length === 0) {
        throw new Error(`Invalid Hampers "${id}": must define non-empty "bundleItems"`);
      }
      bundleItems = r.bundleItems.map((item, bIdx) =>
        assertNonEmptyString(item, `bundleItems[${bIdx}]`, `Hampers "${id}"`),
      );
    }

    return {
      id,
      slug,
      name,
      category: r.category,
      tagline,
      description,
      shelfLife,
      accent: r.accent,
      surfaceClass: ACCENT_SURFACE_CLASSES[r.accent],
      imageKey,
      variants,
      ...(bundleItems ? { bundleItems } : {}),
    };
  });
}

let cachedCatalog: readonly Product[] | null = null;

/** Return the validated Manggayu Product catalog. */
export function getCatalog(): readonly Product[] {
  if (!cachedCatalog) {
    cachedCatalog = parseCatalog(rawProducts);
  }
  return cachedCatalog;
}

/** Products currently available for sale, in display order. */
export const AVAILABLE_PRODUCT_SLUGS = [
  'manisan-mangga-jar',
  'dodol-mangga-tradisional',
  'pie-mangga-khas-indramayu',
] as const;

/**
 * Return the available Products in display order. Throws loudly when a slug
 * no longer exists in the catalog so a rename cannot silently drop a product.
 */
export function getAvailableProducts(catalog: readonly Product[] = getCatalog()): readonly Product[] {
  return AVAILABLE_PRODUCT_SLUGS.map((slug) => {
    const product = catalog.find((p) => p.slug === slug);
    if (!product) throw new Error(`Unknown available Product slug "${slug}"`);
    return product;
  });
}

/** Return the primary Hampers Product from the catalog, if present. */
export function getFeaturedHampers(catalog: readonly Product[] = getCatalog()): Product | undefined {
  return catalog.find((p) => p.category === 'hampers');
}
