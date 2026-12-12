import { describe, expect, it } from 'vitest';
import { MOBILE_NAV_ITEMS, NAV_ITEMS, PRIMARY_CTA, isNavItemActive } from './navigation';

describe('NAV_ITEMS', () => {
  it('lists the six primary pages in order', () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual([
      'Beranda',
      'Produk',
      'Cerita Kami',
      'FAQ',
      'Blog',
      'Kontak',
    ]);
    expect(NAV_ITEMS.map((item) => item.href)).toEqual([
      '/',
      '/produk',
      '/cerita-kami',
      '/faq',
      '/blog',
      '/kontak',
    ]);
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
      'Kontak',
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

describe('PRIMARY_CTA', () => {
  it('points at the Kontak navigation entry', () => {
    const kontak = NAV_ITEMS.find((item) => item.label === 'Kontak');
    expect(PRIMARY_CTA).toEqual({ label: 'Hubungi Kami', href: kontak?.href });
  });
});
