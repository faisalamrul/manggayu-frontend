import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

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

describe('Storefront layout', () => {
  it('keeps hero overlay text in the same horizontal container as the page sections', () => {
    const html = markup();
    // The overlay wrapper is absolute; the first child is the text container
    // that must line up with the logo and the page sections.
    const textContainers = [
      ...html.matchAll(
        /<div class="pointer-events-none absolute inset-0 z-10[^"]*">\s*<div class="([^"]+)"/g,
      ),
    ].map((match) => match[1] ?? '');

    // One overlay per hero slide: the three slides each carry their own copy.
    expect(textContainers).toHaveLength(3);
    for (const classes of textContainers) {
      expect(classes).toContain('mx-auto');
      expect(classes).toContain('max-w-6xl');
      expect(classes).toContain('px-4');
      expect(classes).toContain('sm:px-6');
    }
  });
});
