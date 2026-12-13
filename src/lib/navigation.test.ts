import { describe, expect, it } from 'vitest';
import {
  MOBILE_NAV_ITEMS,
  NAV_ITEMS,
  PRIMARY_CTA,
  getPublishedNavItems,
  isNavItemActive,
  isPublishedHref,
} from './navigation';

describe('NAV_ITEMS', () => {
  it('lists the five primary pages in order', () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      'Beranda',
      'Produk',
      'Cerita Kami',
      'FAQ',
      'Blog',
    ]);
    expect(NAV_ITEMS.map((item) => item.href)).toEqual([
      '/',
      '/produk',
      '/cerita-kami',
      '/faq',
      '/blog',
    ]);
  });

  it('does not link to the retired Kontak page', () => {
    expect(NAV_ITEMS.some((item) => item.href === '/kontak')).toBe(false);
  });
});

describe('MOBILE_NAV_ITEMS', () => {
  it('keeps every primary destination and surfaces Reseller / Mitra', () => {
    expect(MOBILE_NAV_ITEMS.map((item) => item.label)).toEqual([
      'Beranda',
      'Produk',
      'Cerita Kami',
      'FAQ',
      'Reseller / Mitra',
      'Artikel',
    ]);
    expect(MOBILE_NAV_ITEMS.find((item) => item.label === 'Artikel')?.href).toBe('/blog');
    expect(MOBILE_NAV_ITEMS.find((item) => item.label === 'Reseller / Mitra')?.href).toBe(
      '/#a-reseller',
    );
  });

  it('gives every item an icon', () => {
    for (const item of MOBILE_NAV_ITEMS) {
      expect(item.icon, item.label).toBeTruthy();
    }
  });
});

describe('isNavItemActive', () => {  it('marks Beranda active only on the home path', () => {
    expect(isNavItemActive('/', '/')).toBe(true);
    expect(isNavItemActive('/produk', '/')).toBe(false);
  });

  it('marks a page active on its own path', () => {
    expect(isNavItemActive('/produk', '/produk')).toBe(true);
    expect(isNavItemActive('/blog', '/produk')).toBe(false);
  });

  it('keeps a page active on its nested paths', () => {
    expect(isNavItemActive('/produk/hampers-mangga', '/produk')).toBe(true);
  });

  it('does not match a path that merely shares a prefix', () => {
    expect(isNavItemActive('/produk-lain', '/produk')).toBe(false);
  });

  it('ignores a trailing slash', () => {
    expect(isNavItemActive('/faq/', '/faq')).toBe(true);
  });
});

describe('isPublishedHref', () => {
  it('excludes routes that only render a heading', () => {
    for (const href of ['/faq', '/cerita-kami']) {
      expect(isPublishedHref(href), href).toBe(false);
    }
  });

  it('publishes the blog now that it lists real posts', () => {
    expect(isPublishedHref('/blog')).toBe(true);
  });

  it('keeps routes with real content', () => {
    for (const href of ['/', '/produk', '/blog', '/#a-reseller']) {
      expect(isPublishedHref(href), href).toBe(true);
    }
  });
});

describe('getPublishedNavItems', () => {
  it('drops unpublished destinations from both nav sets', () => {
    expect(getPublishedNavItems(NAV_ITEMS).map((item) => item.href)).toEqual([
      '/',
      '/produk',
      '/blog',
    ]);
    expect(getPublishedNavItems(MOBILE_NAV_ITEMS).map((item) => item.href)).toEqual([
      '/',
      '/produk',
      '/#a-reseller',
      '/blog',
    ]);
  });
});

describe('PRIMARY_CTA', () => {
  it('opens a WhatsApp inquiry since the Kontak page was retired', () => {
    expect(PRIMARY_CTA.label).toBe('Hubungi Kami');
    expect(PRIMARY_CTA.href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(PRIMARY_CTA.href)).toContain('saya mau bertanya');
  });
});
