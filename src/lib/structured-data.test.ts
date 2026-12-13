import { describe, expect, it } from 'vitest';
import type { Product } from './catalog';
import {
  buildBlogItemList,
  buildBlogPostingSchema,
  buildBreadcrumbList,
  buildOrganizationSchema,
  buildProductItemList,
  buildProductSchema,
} from './structured-data';

const product: Product = {
  id: 'prod-1',
  slug: 'pie-mangga',
  name: 'Pie Mangga',
  category: 'makanan',
  tagline: 'Kulit pie renyah berpadu isian selai mangga lembut legit.',
  description: 'Oleh-oleh favorit keluarga dengan selai mangga gedong gincu di dalam.',
  shelfLife: '10 hari suhu ruang',
  accent: 'terracotta',
  surfaceClass: 'bg-terracotta/15',
  imageKey: 'pie',
  variants: [
    { label: 'Isi 8 pcs', priceIDR: 72000, inStock: true },
    { label: 'Isi 4 pcs', priceIDR: 32000, inStock: true },
  ],
};

const outOfStock: Product = {
  ...product,
  slug: 'dodol-mangga',
  name: 'Dodol Mangga',
  variants: [{ label: 'Box 250g', priceIDR: 21000, inStock: false }],
};

const pageUrl = 'https://manggayu.example/';

describe('buildProductSchema', () => {
  it('describes a Product with its cheapest price and stock status', () => {
    const schema = buildProductSchema(product, 'https://manggayu.example/pie.jpg', pageUrl);

    expect(schema).toMatchObject({
      '@type': 'Product',
      name: 'Pie Mangga',
      description: product.description,
      image: 'https://manggayu.example/pie.jpg',
      brand: { '@type': 'Brand', name: 'Manggayu' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'IDR',
        price: '32000',
        availability: 'https://schema.org/InStock',
        url: pageUrl,
      },
    });
  });

  it('marks a Product as out of stock when every Variant is unavailable', () => {
    const schema = buildProductSchema(outOfStock, 'https://manggayu.example/dodol.jpg', pageUrl);

    expect(schema.offers.availability).toBe('https://schema.org/OutOfStock');
  });
});

describe('buildProductItemList', () => {
  it('lists the Products in display order, linking to their catalog anchors', () => {
    const list = buildProductItemList({
      products: [product, outOfStock],
      pageUrl: 'https://manggayu.example/produk',
    });

    expect(list['@context']).toBe('https://schema.org');
    expect(list['@type']).toBe('ItemList');
    expect(list.itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Pie Mangga',
        url: 'https://manggayu.example/produk#pie-mangga',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Dodol Mangga',
        url: 'https://manggayu.example/produk#dodol-mangga',
      },
    ]);
  });
});

describe('buildBreadcrumbList', () => {
  it('numbers the breadcrumb entries in order', () => {
    const crumbs = buildBreadcrumbList([
      { name: 'Beranda', url: 'https://manggayu.example/' },
      { name: 'Produk', url: 'https://manggayu.example/produk' },
    ]);

    expect(crumbs['@type']).toBe('BreadcrumbList');
    expect(crumbs.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://manggayu.example/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Produk',
        item: 'https://manggayu.example/produk',
      },
    ]);
  });
});

describe('buildBlogPostingSchema', () => {
  it('describes an article without inventing ratings or authors', () => {
    const schema = buildBlogPostingSchema({
      title: 'Mengenal Mangga Harum Manis',
      description: 'Lorem ipsum dolor sit amet.',
      imageUrl: 'https://manggayu.example/cover.webp',
      datePublished: '2026-12-12',
      url: 'https://manggayu.example/blog/mangga-harum-manis',
    });

    expect(schema).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Mengenal Mangga Harum Manis',
      description: 'Lorem ipsum dolor sit amet.',
      image: 'https://manggayu.example/cover.webp',
      datePublished: '2026-12-12',
      author: { '@type': 'Organization', name: 'Manggayu' },
      publisher: { '@type': 'Organization', name: 'Manggayu' },
      mainEntityOfPage: 'https://manggayu.example/blog/mangga-harum-manis',
    });
    expect(JSON.stringify(schema)).not.toContain('aggregateRating');
  });
});

describe('buildBlogItemList', () => {
  it('numbers the posts in display order', () => {
    const list = buildBlogItemList({
      posts: [
        { title: 'Satu', url: 'https://manggayu.example/blog/satu' },
        { title: 'Dua', url: 'https://manggayu.example/blog/dua' },
      ],
    });

    expect(list['@type']).toBe('ItemList');
    expect(list.name).toBe('Blog Manggayu');
    expect(list.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Satu', url: 'https://manggayu.example/blog/satu' },
      { '@type': 'ListItem', position: 2, name: 'Dua', url: 'https://manggayu.example/blog/dua' },
    ]);
  });
});

describe('homepage structured data guardrail', () => {
  it('stays on Organization and ItemList without unsupported claims', () => {
    const organization = buildOrganizationSchema({
      url: 'https://manggayu.example/',
      logoUrl: 'https://manggayu.example/logo.webp',
      telephone: '+6281221036628',
    });
    const itemList = buildProductItemList({
      products: [product],
      pageUrl: 'https://manggayu.example/produk',
    });

    expect([organization['@type'], itemList['@type']]).toEqual(['Organization', 'ItemList']);

    const serialized = JSON.stringify([organization, itemList]);
    for (const forbidden of [
      'WebSite',
      'SearchAction',
      'LocalBusiness',
      'aggregateRating',
      'review',
    ]) {
      expect(serialized).not.toContain(forbidden);
    }
  });
});

describe('buildOrganizationSchema', () => {
  it('identifies the Manggayu brand with its logo and phone', () => {
    const organization = buildOrganizationSchema({
      url: 'https://manggayu.example/',
      logoUrl: 'https://manggayu.example/logo.webp',
      telephone: '+6281221036628',
    });

    expect(organization).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Manggayu',
      url: 'https://manggayu.example/',
      logo: 'https://manggayu.example/logo.webp',
      telephone: '+6281221036628',
    });
  });
});
