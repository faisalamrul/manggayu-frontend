import { describe, expect, it } from 'vitest';
import {
  buildCategoryFilterEvent,
  buildHeaderNavClickEvent,
  buildOrderInquiryEvent,
  isGtmEnabled,
  parseGtmId,
  pushDataLayerEvent,
  resolveGtmId,
} from './analytics';

describe('parseGtmId', () => {
  it('accepts valid GTM container IDs and trims whitespace', () => {
    expect(parseGtmId('GTM-ABC1234')).toBe('GTM-ABC1234');
    expect(parseGtmId('  GTM-XYZ99  ')).toBe('GTM-XYZ99');
  });

  it('rejects empty, non-string, or malformed GTM IDs', () => {
    expect(parseGtmId(undefined)).toBeNull();
    expect(parseGtmId('')).toBeNull();
    expect(parseGtmId('   ')).toBeNull();
    expect(parseGtmId('G-1234567')).toBeNull();
    expect(parseGtmId('gtm-abc123')).toBeNull();
    expect(parseGtmId('GTM-123<script>')).toBeNull();
  });
});

describe('isGtmEnabled & resolveGtmId', () => {
  it('defaults to enabled when flag is unset or empty', () => {
    expect(isGtmEnabled(undefined)).toBe(true);
    expect(isGtmEnabled('')).toBe(true);
    expect(isGtmEnabled('   ')).toBe(true);
    expect(isGtmEnabled('true')).toBe(true);
    expect(isGtmEnabled(true)).toBe(true);
    expect(resolveGtmId('GTM-ABC1234', undefined)).toBe('GTM-ABC1234');
    expect(resolveGtmId('GTM-ABC1234', 'true')).toBe('GTM-ABC1234');
  });

  it('disables GTM when flag is explicitly falsey', () => {
    expect(isGtmEnabled(false)).toBe(false);
    expect(isGtmEnabled('false')).toBe(false);
    expect(isGtmEnabled(' FALSE ')).toBe(false);
    expect(isGtmEnabled('0')).toBe(false);
    expect(isGtmEnabled('off')).toBe(false);
    expect(isGtmEnabled('no')).toBe(false);
    expect(resolveGtmId('GTM-ABC1234', 'false')).toBeNull();
    expect(resolveGtmId('GTM-ABC1234', '0')).toBeNull();
  });
});

describe('analytics event builders', () => {
  it('builds order_inquiry_click event with domain fields and sanitized price', () => {
    expect(
      buildOrderInquiryEvent({
        productId: 'keripik-mangga',
        productName: 'Keripik Mangga Gedong',
        category: 'makanan',
        variantLabel: '100g',
        priceIDR: 25000,
      }),
    ).toEqual({
      event: 'order_inquiry_click',
      product_id: 'keripik-mangga',
      product_name: 'Keripik Mangga Gedong',
      category: 'makanan',
      variant_label: '100g',
      price_idr: 25000,
      channel: 'whatsapp',
    });

    expect(
      buildOrderInquiryEvent({
        productId: 'dodol',
        productName: 'Dodol Mangga',
        category: 'makanan',
        variantLabel: '250g',
        priceIDR: -100,
      }).price_idr,
    ).toBe(0);
  });

  it('builds category_filter_select event', () => {
    expect(buildCategoryFilterEvent('hampers')).toEqual({
      event: 'category_filter_select',
      category: 'hampers',
    });
    expect(buildCategoryFilterEvent('semua')).toEqual({
      event: 'category_filter_select',
      category: 'semua',
    });
  });

  it('builds header_nav_click event', () => {
    expect(
      buildHeaderNavClickEvent({
        label: 'Hubungi Kami',
        href: '#a-faq',
        location: 'mobile',
        kind: 'cta',
      }),
    ).toEqual({
      event: 'header_nav_click',
      label: 'Hubungi Kami',
      href: '#a-faq',
      location: 'mobile',
      kind: 'cta',
    });
  });
});

describe('pushDataLayerEvent', () => {
  it('pushes event payload onto the target dataLayer array', () => {
    const dataLayer: Record<string, unknown>[] = [];
    const event = buildCategoryFilterEvent('minuman');

    const pushed = pushDataLayerEvent(event, dataLayer);

    expect(pushed).toBe(true);
    expect(dataLayer).toEqual([{ event: 'category_filter_select', category: 'minuman' }]);
  });

  it('returns false when no window or target array exists', () => {
    const event = buildCategoryFilterEvent('semua');
    expect(pushDataLayerEvent(event)).toBe(false);
  });
});
