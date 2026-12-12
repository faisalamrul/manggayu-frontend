/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'mango-gold': '#F4A216',
        'mango-gold-hover': '#E0920E',
        'forest-green': '#2E5A44',
        'terracotta': '#A0522D',
        'warm-cream': '#FDF8F0',
        'ink-dark': '#1F2924',
        sage: '#8BA091',
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        'open-sauce': ['"Open Sauce Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
