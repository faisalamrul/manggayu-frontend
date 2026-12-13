import { describe, expect, it } from 'vitest';
import { BLOG_PATH, getBlogPostHref, getReadingTime } from './blog';

describe('blog helpers', () => {
  it('builds post URLs under /blog without a trailing slash', () => {
    expect(BLOG_PATH).toBe('/blog');
    expect(getBlogPostHref('mangga-harum-manis')).toBe('/blog/mangga-harum-manis');
  });

  it('estimates reading time from the body word count', () => {
    const twoHundredWords = Array.from({ length: 200 }, () => 'lorem').join(' ');
    expect(getReadingTime(twoHundredWords)).toBe(1);
    expect(getReadingTime(`${twoHundredWords} lorem`)).toBe(2);
    expect(getReadingTime(twoHundredWords, 100)).toBe(2);
  });

  it('never reports zero minutes', () => {
    expect(getReadingTime('')).toBe(1);
    expect(getReadingTime(undefined)).toBe(1);
  });
});
