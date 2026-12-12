# Manggayu Landing Page — Design & Architecture Spec (Tahap 1)

Dokumen ini adalah rancangan desain visual, arsitektur folder, kontrak data, dan strategi SEO untuk website **Manggayu — Oleh-Oleh Khas Indramayu** sebelum masuk ke tahap implementasi kode.

---

## 1. Tech Stack

| Layer | Teknologi | Peran |
| :--- | :--- | :--- |
| Framework | **Astro (SSG)** | Static Site Generation untuk HTML penuh, kecepatan muat tinggi, dan SEO optimal |
| Language | **TypeScript (Strict)** | Type-safety untuk model domain (`Product`, `Variant`), service, dan script UI |
| Styling | **Tailwind CSS** | Utility-first responsive design dengan custom design tokens dari Brand Guideline |
| HTTP Client | **Axios** | Typed API service layer (`src/services/`) yang membaca dummy JSON / local endpoint dan siap dihubungkan ke backend API |
| Typography | **@fontsource/lora** & **@fontsource/plus-jakarta-sans** | Self-hosted webfonts untuk mencegah CLS (Cumulative Layout Shift) |
| SEO Tools | **@astrojs/sitemap** & JSON-LD | Sitemap XML otomatis, canonical URL, OpenGraph, dan Schema.org structured data |

---

## 2. Design Tokens (Manggayu Brand Guideline)

### Palet Warna

| Token Tailwind | Hex | Penggunaan |
| :--- | :--- | :--- |
| `mango-gold` | `#F4A216` | Aksen utama, badge promo/unggulan, highlight ikon, indikator aktif carousel, background CTA utama header |
| `mango-gold-hover` | `#E0920E` | Hover untuk elemen beraksen `mango-gold` (CTA header, tautan navigasi) |
| `forest-green` | `#2E5A44` | Warna primer brand, heading utama, tombol CTA sekunder, background section cerita |
| `terracotta` | `#A0522D` | Aksen hangat pendukung, border/tag kategori, tombol CTA utama / hover state |
| `warm-cream` | `#FDF8F0` | Background utama halaman (menjaga kesan hangat, natural, dan kontras nyaman) |
| `ink-dark` | `#1F2924` | Teks body utama (kontras tinggi di atas `#FDF8F0`, memenuhi WCAG AA) |

### Tipografi
- **Display / Heading (`font-serif`)**: `Lora` — digunakan untuk `h1`, `h2`, `h3`, judul produk, dan kutipan cerita Indramayu.
- **Body / UI (`font-sans`)**: `Plus Jakarta Sans` — digunakan untuk paragraf, label varian, harga, tombol, navigasi, dan FAQ.
- **Skala Responsif (`clamp` / Tailwind breakpoints)**:
  - `h1` Hero: `text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight`
  - `h2` Section: `text-2xl sm:text-3xl font-semibold`
  - Body: `text-base leading-relaxed` (minimum `12px` untuk seluruh teks di mobile; body tetap 16px untuk keterbacaan & SEO mobile-friendly)

---

## 3. Arsitektur Halaman & Wireframe Responsif

### Route & SEO Mapping
- **`/` (Landing Page)**: Target keyword utama *"oleh-oleh khas Indramayu"*, *"olahan mangga Indramayu"*, *"Manggayu"*.
- **`/produk` (Katalog Lengkap)**: Daftar seluruh **Product** dengan filter **Category** (`Semua`, `Minuman`, `Makanan`, `Hampers`).
- **`/produk/[slug]` (Detail Produk)**: Halaman SEO-friendly per **Product** (foto galeri, deskripsi, komposisi, daya tahan simpan / `shelfLife`, pemilih **Variant**, dan tombol **Order Inquiry** via WhatsApp).
- **`/api/products.json` & `/api/products/[slug].json`**: Static JSON endpoints yang dikonsumsi oleh `axios` service layer.
- **`/sitemap-index.xml` & `/robots.txt`**: Di-generate otomatis saat build.

### Layout 7 Section Landing Page (`/`)

```text
+-----------------------------------------------------------------------+
| 1. NAVBAR (Sticky, h-16, backdrop-blur)                               |
| [Logo M] Manggayu      Beranda  Produk  Cerita Kami  FAQ   [Pesan WA] |
+-----------------------------------------------------------------------+
| 2. HERO SECTION (2-col Desktop / 1-col Stacked Mobile)                |
|  [Badge: Oleh-Oleh Khas Indramayu]                                    |
|  H1: Manisnya Mangga Indramayu, Dalam Kemasan Modern                  |
|  Subheadline: Diolah langsung dari petani lokal Indramayu...          |
|  [CTA: Jelajahi Produk]  [CTA: Pesan via WhatsApp]                    |
|                                        +---------------------------+  |
|                                        | Visual Tugu Mangga /      |  |
|                                        | Produk Unggulan (LCP opt) |  |
|                                        +---------------------------+  |
+-----------------------------------------------------------------------+
| 3. PRODUCT SHOWCASE CAROUSEL (1 Slide = 1 Product Unggulan)           |
|  Filter Category: [Semua] [Minuman] [Makanan] [Hampers]               |
|  < [ Slide 1: Keripik Mangga ]   [ Slide 2: Pie Mangga ] >            |
|    - Mobile: 1 slide full-width (touch swipe + CSS scroll-snap)       |
|    - Desktop: Split card (Foto produk kiri | Info, harga mulai,       |
|      badge daya tahan, tombol "Lihat Detail" & "Pesan WA" kanan)      |
|    - Indikator: Dots + Counter (1 / 6) + Keyboard Arrow support       |
+-----------------------------------------------------------------------+
| 4. BRAND STORY & PETANI INDRAMAYU (Bg: #2E5A44 / Forest Green)        |
|  [Foto Kebun / Petani Mangga]  |  Cerita Kota Mangga & Kemitraan      |
|                                |  Petani Lokal Indramayu              |
+-----------------------------------------------------------------------+
| 5. KEUNGGULAN MANGGAYU (Grid 1-col Mobile -> 2-col -> 4-col Desktop)  |
|  [100% Mangga Indramayu] [Kemasan Modern] [Daya Tahan] [Petani Lokal] |
+-----------------------------------------------------------------------+
| 6. TESTIMONI & FAQ ACCORDION (Schema.org FAQPage)                     |
|  - Kartu Testimoni Pelanggan (horizontal scroll di mobile, 3-col web) |
|  - FAQ Accordion: pengiriman luar kota, daya tahan, pemesanan hampers |
+-----------------------------------------------------------------------+
| 7. CTA BANNER & FOOTER                                                |
|  Banner: "Bawa Pulang Manisnya Indramayu Hari Ini" -> [WhatsApp]      |
|  Footer: Logo, Navigasi, Link Shopee/Tokopedia, Alamat Indramayu      |
+-----------------------------------------------------------------------+
```

### Detail Responsiveness Breakpoints
- **Mobile (`< 640px`)**: Single column, padding `px-4`, tombol CTA `min-h-[44px]` (touch-friendly), carousel 1 slide penuh dengan `scroll-snap-type: x mandatory`, navbar menu collapse ke drawer/sheet ringan.
- **Tablet (`640px – 1023px`)**: Grid 2 kolom untuk Keunggulan & Katalog, carousel menampilkan 1 slide utama dengan peek/preview slide berikutnya.
- **Desktop (`>= 1024px`)**: Container `max-w-6xl mx-auto`, Hero & Carousel menggunakan split layout 2 kolom yang seimbang, tombol navigasi Prev/Next di sisi kiri-kanan carousel.

---

## 4. Struktur Folder Proyek

```text
manggayu-frontend/
├── GLOSSARY.md                      # Kamus istilah domain Manggayu
├── docs/
│   └── DESIGN-SPEC.md               # Dokumen spesifikasi desain & arsitektur ini
├── public/
│   ├── robots.txt                   # Aturan crawler mesin pencari
│   ├── favicon.svg                  # Logo Manggayu
│   └── images/
│       ├── brand/                   # Logo, motif batik/gelombang, Tugu Mangga
│       └── products/                # Foto produk (.webp / .avif teroptimasi)
├── src/
│   ├── data/
│   │   └── products.json            # Dummy JSON katalog produk Manggayu
│   ├── types/
│   │   ├── product.ts               # Interface Product, Variant, Category
│   │   └── seo.ts                   # Interface SEOProps & JSON-LD types
│   ├── services/
│   │   ├── apiClient.ts             # Konfigurasi instance Axios (baseURL, timeout, interceptor)
│   │   └── productService.ts        # Fungsi typed fetchProducts(), fetchProductBySlug()
│   ├── utils/
│   │   ├── formatCurrency.ts        # Format Rupiah (Rp XX.XXX)
│   │   ├── whatsapp.ts              # Generator link Order Inquiry WhatsApp
│   │   └── seoSchema.ts             # Builder JSON-LD (Organization, Product, FAQPage, Breadcrumb)
│   ├── styles/
│   │   └── global.css               # Tailwind directives + @fontsource imports + scroll-snap utilities
│   ├── layouts/
│   │   └── BaseLayout.astro         # HTML shell, <head> SEO meta, OG tags, JSON-LD slot
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.astro
│   │   │   ├── Footer.astro
│   │   │   └── SeoHead.astro
│   │   ├── landing/
│   │   │   ├── HeroSection.astro
│   │   │   ├── ProductCarousel.astro # Carousel responsif (CSS Scroll Snap + Vanilla TS)
│   │   │   ├── BrandStorySection.astro
│   │   │   ├── FeaturesSection.astro
│   │   │   ├── TestimonialsFaqSection.astro
│   │   │   └── CtaBanner.astro
│   │   └── product/
│   │       ├── ProductCard.astro
│   │       └── VariantSelector.astro
│   └── pages/
│       ├── index.astro              # Landing Page utama (/)
│       ├── produk/
│       │   ├── index.astro          # Katalog semua produk (/produk)
│       │   └── [slug].astro         # Detail produk dinamis SSG (/produk/[slug])
│       └── api/
│           ├── products.json.ts     # Endpoint dummy JSON lokal untuk Axios
│           └── products/
│               └── [slug].json.ts
├── astro.config.mjs                 # Integrasi Tailwind & @astrojs/sitemap
├── tailwind.config.mjs              # Custom palette & font family Manggayu
└── tsconfig.json                    # TypeScript strict config + path aliases (@/*)
```

---

## 5. Kontrak Data Dummy JSON (`Product`)

```ts
export type Category = 'minuman' | 'makanan' | 'hampers';

export interface Variant {
  label: string;        // Contoh: "250ml", "150g", "Isi 4 pcs"
  priceIDR: number;     // Contoh: 25000
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  images: string[];
  isFeatured: boolean;  // Menentukan tampil di Product Showcase Carousel
  ingredients: string[];
  shelfLife: string;    // Contoh: "14 hari suhu ruang"
  variants: Variant[];
  bundleItems?: string[]; // Khusus category 'hampers'
}
```

### Daftar Produk Awal (Berdasarkan Brand Guideline)
1. **Minuman Mangga Segar** (`minuman`, `isFeatured: true`)
2. **Keripik Mangga Indramayu** (`makanan`, `isFeatured: true`)
3. **Dodol Mangga Tradisional** (`makanan`, `isFeatured: true`)
4. **Pie Mangga Khas Indramayu** (`makanan`, `isFeatured: true`)
5. **Manisan Mangga Jar** (`makanan`, `isFeatured: true`)
6. **Paket Hampers Oleh-Oleh** (`hampers`, `isFeatured: true`)

---

## 6. Checklist Fokus SEO

- [x] **Semantic HTML5**: Satu `<h1>` per halaman, hierarki `<h2>`–`<h3>` rapi, penggunaan `<main>`, `<section>`, `<article>`, `<nav>`.
- [x] **Meta Tags Lengkap**: `<title>` unik per halaman, `<meta name="description">`, `<link rel="canonical">`, Open Graph (`og:title`, `og:description`, `og:image`), dan Twitter Card.
- [x] **Structured Data (JSON-LD)**:
  - `Organization` / `LocalBusiness` di halaman utama (lokasi Indramayu).
  - `Product` + `Offer` di `/produk/[slug]`.
  - `BreadcrumbList` di `/produk` dan `/produk/[slug]`.
  - `FAQPage` di section FAQ landing page.
- [x] **Core Web Vitals & Media**: Format gambar `.webp`, atribut `width` & `height` eksplisit (anti-CLS), `loading="eager"` untuk gambar Hero, `loading="lazy"` untuk gambar di bawah lipatan (*below the fold*), serta `alt` deskriptif mengandung keyword natural.
- [x] **Crawlability**: `@astrojs/sitemap` & `robots.txt`.
