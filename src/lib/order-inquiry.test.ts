import { describe, expect, it } from 'vitest';
import {
  buildOrderInquiry,
  formatPrice,
  getStartingPrice,
  type ProductInquiryInput,
} from './order-inquiry';

const sampleProduct: ProductInquiryInput = {
  name: 'Keripik Mangga Gedong',
  variants: [
    { label: '250g', priceIDR: 45000, inStock: true },
    { label: '100g', priceIDR: 22000, inStock: true },
    { label: '500g', priceIDR: 80000, inStock: false },
  ],
};

describe('formatPrice', () => {
  it('formats IDR integers with Indonesian grouping', () => {
    expect(formatPrice(25000)).toBe('Rp 25.000');
    expect(formatPrice(115000)).toBe('Rp 115.000');
  });

  it('clamps non-finite or negative numbers to Rp 0', () => {
    expect(formatPrice(-500)).toBe('Rp 0');
    expect(formatPrice(Number.NaN)).toBe('Rp 0');
  });
});

describe('getStartingPrice', () => {
  it('returns the lowest price across all Variants regardless of order or stock', () => {
    const product: ProductInquiryInput = {
      name: 'Dodol Mangga',
      variants: [
        { label: 'Box 500g', priceIDR: 50000, inStock: true },
        { label: 'Mini 150g', priceIDR: 18000, inStock: false },
      ],
    };
    expect(getStartingPrice(product)).toEqual({
      priceIDR: 18000,
      formatted: 'Rp 18.000',
    });
  });

  it('returns null when a Product has no Variants', () => {
    expect(getStartingPrice({ name: 'Empty', variants: [] })).toBeNull();
  });
});

describe('buildOrderInquiry', () => {
  it('builds a general store WhatsApp URL when no Product is provided', () => {
    const result = buildOrderInquiry();
    expect(result).toEqual({
      available: true,
      url: 'https://wa.me/6281234567890',
      message: '',
      variant: null,
      formattedPrice: null,
    });
  });

  it('supports customMessage for general store inquiries and strips non-digits from phone', () => {
    const result = buildOrderInquiry({
      phone: '+62 811-2233-4455',
      customMessage: 'Halo Manggayu, mau tanya Hampers',
    });
    expect(result).toEqual({
      available: true,
      url: 'https://wa.me/6281122334455?text=Halo%20Manggayu%2C%20mau%20tanya%20Hampers',
      message: 'Halo Manggayu, mau tanya Hampers',
      variant: null,
      formattedPrice: null,
    });
  });

  it('defaults to the cheapest in-stock Variant when variantLabel is omitted', () => {
    const result = buildOrderInquiry({ product: sampleProduct });
    expect(result.available).toBe(true);
    if (!result.available) return;

    expect(result.variant).toEqual({ label: '100g', priceIDR: 22000, inStock: true });
    expect(result.formattedPrice).toBe('Rp 22.000');
    expect(result.message).toBe('Halo Manggayu, saya mau pesan Keripik Mangga Gedong (100g)');
    expect(result.url).toBe(
      `https://wa.me/6281234567890?text=${encodeURIComponent(result.message)}`,
    );
  });

  it('selects an explicit in-stock Variant when variantLabel matches', () => {
    const result = buildOrderInquiry({ product: sampleProduct, variantLabel: '250g' });
    expect(result.available).toBe(true);
    if (!result.available) return;

    expect(result.variant?.label).toBe('250g');
    expect(result.formattedPrice).toBe('Rp 45.000');
  });

  it('returns variant-out-of-stock when the requested Variant is out of stock', () => {
    const result = buildOrderInquiry({ product: sampleProduct, variantLabel: '500g' });
    expect(result).toEqual({
      available: false,
      reason: 'variant-out-of-stock',
      variant: { label: '500g', priceIDR: 80000, inStock: false },
    });
  });

  it('returns variant-not-found when variantLabel does not exist', () => {
    const result = buildOrderInquiry({ product: sampleProduct, variantLabel: '1kg' });
    expect(result).toEqual({
      available: false,
      reason: 'variant-not-found',
      variant: null,
    });
  });

  it('returns out-of-stock when no Variant of the Product is in stock', () => {
    const soldOut: ProductInquiryInput = {
      name: 'Pie Mangga',
      variants: [{ label: 'Isi 4 pcs', priceIDR: 35000, inStock: false }],
    };
    expect(buildOrderInquiry({ product: soldOut })).toEqual({
      available: false,
      reason: 'out-of-stock',
      variant: null,
    });
  });
});
