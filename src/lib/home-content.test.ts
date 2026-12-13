import { describe, expect, it } from 'vitest';
import { HOME_SECTIONS, getHomeHeadings, getHomeSection } from './home-content';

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
});
