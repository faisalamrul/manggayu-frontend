import { readFile } from 'node:fs/promises';

let html;
try {
  html = await readFile(
    new URL('../dist/hero-carousel-prototype/index.html', import.meta.url),
    'utf8',
  );
} catch (error) {
  console.error(
    `Prototype check failed: cannot read the built prototype page (${error.code ?? error.message}). Run npm run build first.`,
  );
  process.exit(1);
}

const expected = {
  empty: { carousels: 0, slides: 0, dots: 0, controls: 0 },
  single: { carousels: 1, slides: 1, dots: 1, controls: 1 },
  many: { carousels: 1, slides: 4, dots: 1, controls: 1 },
  'many-no-loop': { carousels: 1, slides: 3, dots: 1, controls: 1 },
};

const failures = [];

for (const [name, counts] of Object.entries(expected)) {
  const start = html.indexOf(`data-prototype-section="${name}"`);
  const end = start === -1 ? -1 : html.indexOf('<!-- /prototype-section -->', start);
  if (start === -1 || end === -1) {
    failures.push(`missing prototype section "${name}"`);
    continue;
  }

  const section = html.slice(start, end);
  const actual = {
    carousels: section.split('data-hero-carousel').length - 1,
    slides: section.split('data-prototype-slide').length - 1,
    dots: section.split('data-hero-dots').length - 1,
    controls: section.split('data-hero-controls').length - 1,
  };

  for (const [key, want] of Object.entries(counts)) {
    if (actual[key] !== want) {
      failures.push(`${name}: expected ${want} ${key}, found ${actual[key]}`);
    }
  }
}

if (failures.length > 0) {
  console.error('Prototype check failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Prototype markup check passed (0, 1, many, and non-looping slides).');
}
