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


export type TrustIconName = 'mango' | 'package' | 'leaf' | 'chat';

export interface TrustItem {
  icon: TrustIconName;
  title: string;
  description: string;
}

export interface HomeSection {
  id: HomeSectionId;
  heading?: HomeHeading;
  trustItems?: readonly TrustItem[];
  contactChannel?: ContactChannel;
}

const HOME_TRUST_ITEMS: readonly TrustItem[] = [
  {
    icon: 'mango',
    title: '100% Mangga Asli',
    description: 'Dipetik dari kebun mitra petani Indramayu.',
  },
  {
    icon: 'package',
    title: 'Kemasan Aman',
    description: 'Tahan kirim jarak jauh & cocok untuk hampers.',
  },
  {
    icon: 'leaf',
    title: 'Tanpa Pengawet',
    description: 'Proses higienis menjaga cita rasa alami.',
  },
  {
    icon: 'chat',
    title: 'Pesan Cepat via WA',
    description: 'Konsultasi varian & stok langsung dengan tim kami.',
  },
];

export const HOME_SECTIONS: readonly HomeSection[] = [
  {
    id: 'hero',
    heading: { level: 1, text: 'Manggayu Oleh-Oleh Mangga Asli Indramayu' },
  },
  { id: 'trust-strip', trustItems: HOME_TRUST_ITEMS },
  { id: 'produk' },
  { id: 'cerita' },
  { id: 'faq' },
  { id: 'artikel' },
  { id: 'reseller' },
  { id: 'kontak', contactChannel: 'whatsapp' },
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
