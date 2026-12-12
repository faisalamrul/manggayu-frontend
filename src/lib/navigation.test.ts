import { describe, expect, it } from 'vitest';
import { NAV_ITEMS, PRIMARY_CTA, isNavItemActive } from './navigation';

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
