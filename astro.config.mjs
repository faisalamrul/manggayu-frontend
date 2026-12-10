import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://faisalamrul.github.io',
  base: '/manggayu-frontend',
});

