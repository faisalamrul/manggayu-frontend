import { describe, expect, it } from 'vitest';
import type { Product } from './catalog';
import { buildProductItemList, buildProductSchema } from './structured-data';

const product: Product = {
  id: 'prod-1',
  slug: 'pie-mangga-khas-indramayu',
  name: 'Pie Mangga Khas Indramayu',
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
  slug: 'dodol-mangga-tradisional',
  name: 'Dodol Mangga Tradisional',
  variants: [{ label: 'Box 250g', priceIDR: 21000, inStock: false }],
};

const pageUrl = 'https://manggayu.example/';

describe('buildProductSchema', () => {
  it('describes a Product with its cheapest price and stock status', () => {
    const schema = buildProductSchema(product, 'https://manggayu.example/pie.jpg', pageUrl);

    expect(schema).toMatchObject({
      '@type': 'Product',
      name: 'Pie Mangga Khas Indramayu',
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
  it('lists the Products in display order with their images', () => {
    const list = buildProductItemList({
      products: [product, outOfStock],
      imageUrls: {
        [product.slug]: 'https://manggayu.example/pie.jpg',
        [outOfStock.slug]: 'https://manggayu.example/dodol.jpg',
      },
      pageUrl,
    });

    expect(list['@context']).toBe('https://schema.org');
    expect(list['@type']).toBe('ItemList');
    expect(list.itemListElement).toHaveLength(2);
    expect(list.itemListElement[0]).toMatchObject({
      '@type': 'ListItem',
      position: 1,
      item: { name: 'Pie Mangga Khas Indramayu', image: 'https://manggayu.example/pie.jpg' },
    });
    expect(list.itemListElement[1]).toMatchObject({
      position: 2,
      item: { name: 'Dodol Mangga Tradisional', image: 'https://manggayu.example/dodol.jpg' },
    });
  });
});
