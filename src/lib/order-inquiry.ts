export interface Variant {
  label: string;
  priceIDR: number;
  inStock: boolean;
}

export interface ProductInquiryInput {
  name: string;
  variants: readonly Variant[];
}

export interface OrderInquiryOptions {
  product?: ProductInquiryInput;
  variantLabel?: string;
  phone?: string;
  customMessage?: string;
}

export type OrderInquiryResult =
  | {
      available: true;
      url: string;
      message: string;
      variant: Variant | null;
      formattedPrice: string | null;
    }
  | {
      available: false;
      reason: 'out-of-stock' | 'variant-not-found' | 'variant-out-of-stock';
      variant: Variant | null;
    };

const DEFAULT_WHATSAPP_PHONE = '6281221036628';

function resolveWhatsAppPhone(override?: string): string {
  const raw =
    override ??
    (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_WHATSAPP_PHONE) ??
    DEFAULT_WHATSAPP_PHONE;
  return String(raw).replace(/\D/g, '') || DEFAULT_WHATSAPP_PHONE;
}

/** Public WhatsApp number (digits with country code) used for Order Inquiry links. */
export function getWhatsAppPhone(override?: string): string {
  return resolveWhatsAppPhone(override);
}

function buildWhatsAppUrl(phone: string, message?: string): string {
  const base = `https://wa.me/${phone}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Format an integer amount in Indonesian Rupiah (`Rp 25.000`). */
export function formatPrice(priceIDR: number): string {
  const safe = Number.isFinite(priceIDR) ? Math.max(0, Math.round(priceIDR)) : 0;
  return `Rp ${safe.toLocaleString('id-ID')}`;
}

/** Derive the lowest price across all Variants of a Product, or null if none exist. */
export function getStartingPrice(
  product: ProductInquiryInput,
): { priceIDR: number; formatted: string } | null {
  if (product.variants.length === 0) return null;
  let minPrice = product.variants[0].priceIDR;
  for (let i = 1; i < product.variants.length; i++) {
    if (product.variants[i].priceIDR < minPrice) {
      minPrice = product.variants[i].priceIDR;
    }
  }
  return { priceIDR: minPrice, formatted: formatPrice(minPrice) };
}

function selectVariant(
  variants: readonly Variant[],
  variantLabel?: string,
):
  | { ok: true; variant: Variant }
  | { ok: false; reason: 'out-of-stock' | 'variant-not-found' | 'variant-out-of-stock'; variant: Variant | null } {
  if (variantLabel !== undefined) {
    const match = variants.find((v) => v.label === variantLabel);
    if (!match) {
      return { ok: false, reason: 'variant-not-found', variant: null };
    }
    if (!match.inStock) {
      return { ok: false, reason: 'variant-out-of-stock', variant: match };
    }
    return { ok: true, variant: match };
  }

  let cheapestInStock: Variant | null = null;
  for (const v of variants) {
    if (!v.inStock) continue;
    if (!cheapestInStock || v.priceIDR < cheapestInStock.priceIDR) {
      cheapestInStock = v;
    }
  }

  if (!cheapestInStock) {
    return { ok: false, reason: 'out-of-stock', variant: null };
  }
  return { ok: true, variant: cheapestInStock };
}

/** Build a WhatsApp Order Inquiry URL for a Product/Variant or a general store inquiry. */
export function buildOrderInquiry(options: OrderInquiryOptions = {}): OrderInquiryResult {
  const phone = resolveWhatsAppPhone(options.phone);

  if (!options.product) {
    const message = options.customMessage?.trim() ?? '';
    return {
      available: true,
      url: buildWhatsAppUrl(phone, message || undefined),
      message,
      variant: null,
      formattedPrice: null,
    };
  }

  const selection = selectVariant(options.product.variants, options.variantLabel);
  if (!selection.ok) {
    return {
      available: false,
      reason: selection.reason,
      variant: selection.variant,
    };
  }

  const message =
    options.customMessage?.trim() ||
    `Halo Manggayu, saya mau pesan ${options.product.name} (${selection.variant.label})`;

  return {
    available: true,
    url: buildWhatsAppUrl(phone, message),
    message,
    variant: selection.variant,
    formattedPrice: formatPrice(selection.variant.priceIDR),
  };
}
