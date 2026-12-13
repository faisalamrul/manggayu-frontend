export type HomeHeadingLevel = 1 | 2;

export interface HomeHeading {
  level: HomeHeadingLevel;
  text: string;
}

export type HomeSectionId =
  | 'hero'
  | 'trust-strip'
  | 'produk'
  | 'cerita'
  | 'faq'
  | 'artikel'
  | 'reseller'
  | 'kontak';

export type ContactChannel = 'whatsapp';

export interface TrustItem {
  title: string;
  description: string;
}

export interface HomeSection {
  id: HomeSectionId;
  heading?: HomeHeading;
  trustItems?: readonly TrustItem[];
  channels?: readonly ContactChannel[];
}

const HOME_TRUST_ITEMS: readonly TrustItem[] = [
  {
    title: '100% Mangga Asli',
    description: 'Dipetik dari kebun mitra petani Indramayu.',
  },
  {
    title: 'Kemasan Aman',
    description: 'Tahan kirim jarak jauh & cocok untuk hampers.',
  },
  {
    title: 'Tanpa Pengawet Berlebih',
    description: 'Proses higienis menjaga cita rasa alami.',
  },
  {
    title: 'Pesan Cepat via WA',
    description: 'Konsultasi varian & stok langsung dengan tim kami.',
  },
];

export const HOME_SECTIONS: readonly HomeSection[] = [
  {
    id: 'hero',
    heading: { level: 1, text: 'Manggayu — Oleh-Oleh Mangga Asli Indramayu' },
  },
  { id: 'trust-strip', trustItems: HOME_TRUST_ITEMS },
  { id: 'produk' },
  { id: 'cerita' },
  { id: 'faq' },
  { id: 'artikel' },
  { id: 'reseller' },
  { id: 'kontak', channels: ['whatsapp'] },
];

export function getHomeHeadings(): readonly HomeHeading[] {
  return HOME_SECTIONS.flatMap((section) => (section.heading ? [section.heading] : []));
}

export function getHomeSection(id: HomeSectionId): HomeSection | undefined {
  return HOME_SECTIONS.find((section) => section.id === id);
}

export const HOME_CATALOG_HREF = '/produk';

export function getHomeProductHref(slug: string): string {
  return `${HOME_CATALOG_HREF}#${slug}`;
}
