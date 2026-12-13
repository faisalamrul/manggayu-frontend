import { describe, expect, it } from 'vitest';
import {
  HOME_CATALOG_HREF,
  HOME_SECTIONS,
  getHomeHeadings,
  getHomeProductHref,
  getHomeSection,
} from './home-content';

describe('home content', () => {
  it('exposes exactly one H1 with the agreed copy', () => {
    const h1s = getHomeHeadings().filter((heading) => heading.level === 1);

    expect(h1s).toHaveLength(1);
    expect(h1s.map((heading) => heading.text)).toEqual([
      'Manggayu — Oleh-Oleh Mangga Asli Indramayu',
    ]);
  });

  it('places the trust strip directly after the hero with four claims', () => {
    const ids = HOME_SECTIONS.map((section) => section.id);

    expect(ids.indexOf('trust-strip')).toBe(ids.indexOf('hero') + 1);
    expect(getHomeSection('trust-strip')?.trustItems?.map((item) => item.title)).toEqual([
      '100% Mangga Asli',
      'Kemasan Aman',
      'Tanpa Pengawet Berlebih',
      'Pesan Cepat via WA',
    ]);
  });

  it('keeps the trust items out of the FAQ', () => {
    expect(getHomeSection('faq')?.trustItems).toBeUndefined();
  });

  it('links every displayed Product to its catalog anchor', () => {
    expect(['manisan-mangga', 'pie-mangga'].map(getHomeProductHref)).toEqual([
      '/produk#manisan-mangga',
      '/produk#pie-mangga',
    ]);
  });

  it('exposes one catalog link and no links to empty pages', () => {
    const hrefs = [HOME_CATALOG_HREF, getHomeProductHref('dodol-mangga')];

    expect(hrefs.filter((href) => href === '/produk')).toHaveLength(1);
    for (const emptyPage of ['/blog', '/faq', '/cerita-kami']) {
      expect(hrefs).not.toContain(emptyPage);
    }
  });

  it('locks the final homepage section order', () => {
    expect(HOME_SECTIONS.map((section) => section.id)).toEqual([
      'hero',
      'trust-strip',
      'produk',
      'cerita',
      'faq',
      'artikel',
      'reseller',
      'kontak',
    ]);
  });

  it('puts reseller after articles and before contact', () => {
    const ids = HOME_SECTIONS.map((section) => section.id);

    expect(ids.indexOf('reseller')).toBeGreaterThan(ids.indexOf('artikel'));
    expect(ids.indexOf('reseller')).toBeLessThan(ids.indexOf('kontak'));
  });

  it('keeps contact to WhatsApp only', () => {
    expect(getHomeSection('kontak')?.channels).toEqual(['whatsapp']);
  });

  it('has no testimonial section', () => {
    expect(HOME_SECTIONS.map((section) => section.id)).not.toContain('testimoni');
  });
});
