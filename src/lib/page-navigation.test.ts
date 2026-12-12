import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { NAV_ITEMS } from './navigation';

const pagesDir = fileURLToPath(new URL('../pages/', import.meta.url));

/** Dev-only prototype pages that intentionally keep their own bare document. */
const EXCLUDED_PAGES = new Set(['hero-carousel-prototype.astro']);

function pageSource(href: string): string {
  const file = href === '/' ? 'index.astro' : `${href.replace(/^\//, '')}.astro`;
  return readFileSync(`${pagesDir}${file}`, 'utf8');
}

describe('page navigation', () => {
  it('resolves every navigation entry to a page', () => {
    for (const item of NAV_ITEMS) {
      expect(() => pageSource(item.href), item.href).not.toThrow();
    }
  });

  it('renders every page through the shared layout', () => {
    const pages = readdirSync(pagesDir).filter(
      (file) => file.endsWith('.astro') && !EXCLUDED_PAGES.has(file),
    );

    expect(pages.length).toBeGreaterThan(0);
    for (const page of pages) {
      expect(readFileSync(`${pagesDir}${page}`, 'utf8'), page).toContain('<BaseLayout');
    }
  });
});
