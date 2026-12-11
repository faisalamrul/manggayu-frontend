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
  it('does not trap the sticky header inside the hero wrapper', () => {
    const html = markup();
    const headerIndex = html.indexOf('<Header />');
    const heroIndex = html.indexOf('id="a-top"');

    expect(headerIndex).toBeGreaterThan(-1);
    expect(heroIndex).toBeGreaterThan(-1);

    const headerParent = openElementsAt(html, headerIndex).at(-1);
    const heroParent = openElementsAt(html, heroIndex).at(-1);

    // A sticky header is bounded by its parent. If both sit in the same
    // wrapper, the header disappears as soon as the hero scrolls away.
    expect(headerParent).not.toBe(heroParent);
  });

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
