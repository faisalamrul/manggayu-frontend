import type { ImageMetadata } from 'astro';

export interface HeaderCta {
  label: string;
  href: string;
}

export interface HeaderProps {
  homeHref?: string;
  logoSrc?: ImageMetadata;
  logoAlt?: string;
  cta?: HeaderCta;
}
