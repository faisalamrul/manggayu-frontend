import { describe, expect, it } from 'vitest';
import { getHomeHeadings } from './home-content';

describe('home content', () => {
  it('exposes exactly one H1 with the agreed copy', () => {
    const h1s = getHomeHeadings().filter((heading) => heading.level === 1);

    expect(h1s).toHaveLength(1);
    expect(h1s.map((heading) => heading.text)).toEqual([
      'Manggayu — Oleh-Oleh Mangga Asli Indramayu',
    ]);
  });
});
