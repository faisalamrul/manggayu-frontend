import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const layout = readFileSync(
  fileURLToPath(new URL('../layouts/BaseLayout.astro', import.meta.url)),
  'utf8',
);

describe('BaseLayout', () => {
  it('keeps the sticky header outside the page content', () => {
    const headerIndex = layout.indexOf('<Header />');
    const mainIndex = layout.indexOf('<main>');

    expect(headerIndex).toBeGreaterThan(-1);
    expect(mainIndex).toBeGreaterThan(headerIndex);
  });

  it('describes the page for search engines', () => {
    expect(layout).toContain('<title>{title}</title>');
    expect(layout).toContain('<meta name="description" content={description} />');
    expect(layout).toContain('rel="canonical"');
    expect(layout).toContain('property="og:title"');
    expect(layout).toContain('name="twitter:card"');
  });

  it('ships a favicon and a social preview image', () => {
    expect(layout).toContain('rel="icon"');
    expect(layout).toContain('rel="apple-touch-icon"');
    expect(layout).toContain('property="og:image"');
    expect(layout).toContain('name="twitter:image"');
  });
});
