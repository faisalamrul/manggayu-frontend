import type { Product } from './catalog';
import { getStartingPrice } from './order-inquiry';

type SchemaContext = 'https://schema.org';

export interface ProductSchema {
  '@type': 'Product';
  name: string;
  description: string;
  image: string;
  brand: { '@type': 'Brand'; name: string };
  offers: {
    '@type': 'Offer';
    priceCurrency: 'IDR';
    price: string;
    availability: string;
    url: string;
  };
}

export interface ItemListSchema {
  '@context': SchemaContext;
  '@type': 'ItemList';
  name: string;
  itemListElement: {
    '@type': 'ListItem';
    position: number;
    item: ProductSchema;
  }[];
}

export interface ProductItemListOptions {
  products: readonly Product[];
  /** Absolute URL for each Product's image, keyed by Product slug. */
  imageUrls: Readonly<Record<string, string>>;
  /** Absolute URL of the page that lists the Products. */
  pageUrl: string;
  name?: string;
}

const IN_STOCK = 'https://schema.org/InStock';
const OUT_OF_STOCK = 'https://schema.org/OutOfStock';

/** Build the schema.org Product node for one catalog Product. */
export function buildProductSchema(
  product: Product,
  imageUrl: string,
  pageUrl: string,
): ProductSchema {
  const startingPrice = getStartingPrice(product);
  const inStock = product.variants.some((variant) => variant.inStock);

  return {
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: imageUrl,
    brand: { '@type': 'Brand', name: 'Manggayu' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'IDR',
      price: String(startingPrice?.priceIDR ?? 0),
      availability: inStock ? IN_STOCK : OUT_OF_STOCK,
      url: pageUrl,
    },
  };
}

/**
 * Build a schema.org ItemList whose entries are the Products rendered on the page.
 * Structured data must describe content a visitor can actually see, so this is
 * emitted where the Products are displayed, not on an empty catalog page.
 */
export function buildProductItemList({
  products,
  imageUrls,
  pageUrl,
  name = 'Produk Manggayu',
}: ProductItemListOptions): ItemListSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: buildProductSchema(product, imageUrls[product.slug] ?? '', pageUrl),
    })),
  };
}
