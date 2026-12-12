import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { NAV_ITEMS } from './navigation';

const source = readFileSync(
  fileURLToPath(new URL('../components/Storefront.astro', import.meta.url)),
  'utf8',
);

/**
 * Drop the frontmatter and HTML comments so only the markup is scanned.
 */
function markup(): string {
  return source
    .replace(/^---[\s\S]*?---/, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

/**
 * Return the start offsets of the block elements still open at `index`.
 * The last entry is the innermost enclosing element.
 */
function openElementsAt(html: string, index: number): number[] {
  const stack: number[] = [];
  const tag = /<(\/?)(div|section|main|header|nav|aside)\b[^>]*?(\/?)>/g;

  for (const match of html.slice(0, index).matchAll(tag)) {
    if (match[3] === '/') continue;
    if (match[1] === '/') stack.pop();
    else stack.push(match.index ?? 0);
  }

  return stack;
}

describe('Storefront layout', () => {
  it('keeps hero overlay text in the same horizontal container as the header and sections', () => {
    const html = markup();
    // The overlay wrapper is absolute; the first child is the text container
    // that must line up with the logo and the page sections.
    const textContainers = [
      ...html.matchAll(
        /<div class="pointer-events-none absolute inset-0 z-10[^"]*">\s*<div class="([^"]+)"/g,
      ),
    ].map((match) => match[1] ?? '');

    expect(textContainers).toHaveLength(2);
    for (const classes of textContainers) {
      expect(classes).toContain('mx-auto');
      expect(classes).toContain('max-w-6xl');
      expect(classes).toContain('px-4');
      expect(classes).toContain('sm:px-6');
    }
  });
});

describe('BaseLayout', () => {
  it('keeps the sticky header outside the page content', () => {
    const layout = readFileSync(
      fileURLToPath(new URL('../layouts/BaseLayout.astro', import.meta.url)),
      'utf8',
    );
    const headerIndex = layout.indexOf('<Header />');
    const mainIndex = layout.indexOf('<main>');

    expect(headerIndex).toBeGreaterThan(-1);
    expect(mainIndex).toBeGreaterThan(headerIndex);
    // A sticky header is bounded by its parent. It must sit at the top level
    // of the page, not inside the content that scrolls away.
    expect(openElementsAt(layout, headerIndex)).toEqual([]);
  });
});

describe('page navigation', () => {
  const pagesDir = fileURLToPath(new URL('../pages/', import.meta.url));

  function pageSource(href: string): string {
    const file = href === '/' ? 'index.astro' : `${href.replace(/^\//, '')}.astro`;
    return readFileSync(`${pagesDir}${file}`, 'utf8');
  }

  it('resolves every navigation entry to a page', () => {
    for (const item of NAV_ITEMS) {
      expect(() => pageSource(item.href), item.href).not.toThrow();
    }
  });

  it('renders every page through the shared layout', () => {
    for (const item of NAV_ITEMS) {
      expect(pageSource(item.href), item.href).toContain('<BaseLayout');
    }
  });
});
