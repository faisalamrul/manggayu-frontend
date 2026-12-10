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
}
