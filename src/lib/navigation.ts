export interface NavItem {
  label: string;
  href: string;
}

/** Primary navigation shared by the header and every page. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Produk', href: '/produk' },
  { label: 'Cerita Kami', href: '/cerita-kami' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/kontak' },
];

export interface CtaItem {
  label: string;
  href: string;
}

/** Primary header call to action; shares the Kontak route with the navigation. */
export const PRIMARY_CTA: CtaItem = { label: 'Hubungi Kami', href: '/kontak' };

function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/**
 * Whether a navigation entry represents the page currently being viewed.
 * Beranda only matches the home path; other entries also stay active on
 * their nested paths, but never on a path that merely shares a prefix.
 */
export function isNavItemActive(pathname: string, href: string): boolean {
  const current = normalizePathname(pathname);
  const target = normalizePathname(href);

  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
