import type { Category, CategoryFilter } from './catalog';

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/;
const DISABLED_FLAG_VALUES = new Set(['false', '0', 'no', 'off']);

export type SalesChannel = 'whatsapp';

export interface OrderInquiryClickEvent {
  event: 'order_inquiry_click';
  product_id: string;
  product_name: string;
  category: Category;
  variant_label: string;
  price_idr: number;
  channel: SalesChannel;
}

export interface CategoryFilterSelectEvent {
  event: 'category_filter_select';
  category: CategoryFilter;
}

export interface HeaderNavClickEvent {
  event: 'header_nav_click';
  label: string;
  href: string;
  location: 'desktop' | 'mobile';
  kind: 'nav' | 'cta';
}

export type AnalyticsEvent =
  | OrderInquiryClickEvent
  | CategoryFilterSelectEvent
  | HeaderNavClickEvent;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Validate and normalize a Google Tag Manager container ID (`GTM-XXXXXXX`). */
export function parseGtmId(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return GTM_ID_PATTERN.test(trimmed) ? trimmed : null;
}

/** Check whether GTM tracking is enabled via an optional boolean/string flag (defaults to true when unset). */
export function isGtmEnabled(raw: unknown): boolean {
  if (typeof raw === 'boolean') return raw;
  if (typeof raw !== 'string') return true;
  const normalized = raw.trim().toLowerCase();
  if (normalized.length === 0) return true;
  return !DISABLED_FLAG_VALUES.has(normalized);
}

/** Resolve the active GTM container ID, returning null when disabled or invalid. */
export function resolveGtmId(rawId: unknown, rawEnabled?: unknown): string | null {
  if (!isGtmEnabled(rawEnabled)) return null;
  return parseGtmId(rawId);
}

/** Build an `order_inquiry_click` dataLayer payload from a Product and Variant. */
export function buildOrderInquiryEvent(input: {
  productId: string;
  productName: string;
  category: Category;
  variantLabel: string;
  priceIDR: number;
  channel?: SalesChannel;
}): OrderInquiryClickEvent {
  const safePrice = Number.isFinite(input.priceIDR) ? Math.max(0, Math.round(input.priceIDR)) : 0;
  return {
    event: 'order_inquiry_click',
    product_id: input.productId,
    product_name: input.productName,
    category: input.category,
    variant_label: input.variantLabel,
    price_idr: safePrice,
    channel: input.channel ?? 'whatsapp',
  };
}

/** Build a `category_filter_select` dataLayer payload. */
export function buildCategoryFilterEvent(category: CategoryFilter): CategoryFilterSelectEvent {
  return {
    event: 'category_filter_select',
    category,
  };
}

/** Build a `header_nav_click` dataLayer payload. */
export function buildHeaderNavClickEvent(input: {
  label: string;
  href: string;
  location: 'desktop' | 'mobile';
  kind: 'nav' | 'cta';
}): HeaderNavClickEvent {
  return {
    event: 'header_nav_click',
    label: input.label,
    href: input.href,
    location: input.location,
    kind: input.kind,
  };
}

/** Push a typed analytics event to `window.dataLayer` (or a provided target array). */
export function pushDataLayerEvent(
  event: AnalyticsEvent,
  target?: Record<string, unknown>[],
): boolean {
  const queue =
    target ??
    (typeof window !== 'undefined' && Array.isArray(window.dataLayer)
      ? window.dataLayer
      : null);
  if (!queue) return false;
  queue.push({ ...event });
  return true;
}
