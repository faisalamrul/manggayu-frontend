export const BLOG_PATH = '/blog';

/** Canonical URL path for one blog post. */
export function getBlogPostHref(slug: string): string {
  return `${BLOG_PATH}/${slug}`;
}

/**
 * Estimate reading time in whole minutes from a markdown body.
 * One minute is the floor so short notes never claim "0 menit".
 */
export function getReadingTime(body: string | undefined, wordsPerMinute = 200): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
