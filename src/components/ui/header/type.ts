import type { ImageMetadata } from 'astro';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderCta {
  label: string;
  href: string;
}

export interface HeaderProps {
  homeHref?: string;
  logoSrc?: ImageMetadata;
  logoAlt?: string;
  navItems?: readonly NavItem[];
  cta?: HeaderCta;
  /**
   * Let the header sit on top of hero content instead of taking part in the
   * document flow. Use it when the hero background should extend behind the
   * header. Default: false.
   */
  overlay?: boolean;
}
