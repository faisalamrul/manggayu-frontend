import type { Product } from './catalog';
import { getStartingPrice } from './order-inquiry';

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

export interface ListItemSchema {
  '@type': 'ListItem';
  position: number;
  name: string;
  url: string;
}

export interface ItemListSchema {
  '@context': 'https://schema.org';
  '@type': 'ItemList';
  name: string;
  itemListElement: ListItemSchema[];
}

export interface ProductItemListOptions {
  products: readonly Product[];
  /** Absolute URL of the catalog page. Each entry links to `#<slug>`. */
  pageUrl: string;
  name?: string;
}

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export interface BreadcrumbListSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: {
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }[];
}

export interface OrganizationSchema {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  url: string;
  logo: string;
  telephone: string;
}

export interface BlogPostingSchema {
  '@context': 'https://schema.org';
  '@type': 'BlogPosting';
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  author: { '@type': 'Organization'; name: string };
  publisher: { '@type': 'Organization'; name: string };
  mainEntityOfPage: string;
}

export interface BlogItem {
  title: string;
  url: string;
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
 * Build a schema.org ItemList linking to the Products shown on the catalog
 * page. The Product nodes live on that page; the homepage only points at them
 * so the same Product is not declared twice.
 */
export function buildProductItemList({
  products,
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
      name: product.name,
      url: `${pageUrl}#${product.slug}`,
    })),
  };
}

/** Build a schema.org BreadcrumbList from ordered page entries. */
export function buildBreadcrumbList(entries: readonly BreadcrumbEntry[]): BreadcrumbListSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: entry.url,
    })),
  };
}

/** Build the site-wide Organization node that identifies the Manggayu brand. */
export function buildOrganizationSchema({
  url,
  logoUrl,
  telephone,
  name = 'Manggayu',
}: {
  url: string;
  logoUrl: string;
  telephone: string;
  name?: string;
}): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo: logoUrl,
    telephone,
  };
}

/** Build the schema.org BlogPosting node for one article page. */
export function buildBlogPostingSchema({
  title,
  description,
  imageUrl,
  datePublished,
  url,
  authorName = 'Manggayu',
}: {
  title: string;
  description: string;
  imageUrl: string;
  /** ISO date, e.g. 2026-12-12. */
  datePublished: string;
  url: string;
  authorName?: string;
}): BlogPostingSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: imageUrl,
    datePublished,
    author: { '@type': 'Organization', name: authorName },
    publisher: { '@type': 'Organization', name: authorName },
    mainEntityOfPage: url,
  };
}

/** Build a schema.org ItemList for the posts shown on a blog index. */
export function buildBlogItemList({
  posts,
  name = 'Blog Manggayu',
}: {
  posts: readonly BlogItem[];
  name?: string;
}): ItemListSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      url: post.url,
    })),
  };
}
