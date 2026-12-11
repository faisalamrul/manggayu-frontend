# HeroCarousel — manual QA checklist

Prototype page: `/hero-carousel-prototype` (`src/pages/hero-carousel-prototype.astro`).
Component: `src/components/ui/hero-carousel/HeroCarousel.astro`.
Props and defaults: `src/components/ui/hero-carousel/type.ts`.
Pure helpers: `src/lib/hero-carousel.ts` (covered by `src/lib/hero-carousel.test.ts`).

## Setup

```sh
npm run dev
# open http://localhost:4321/hero-carousel-prototype
```

Automated checks before manual QA:

```sh
npm test           # unit tests for the pure helpers
npm run build      # renders the prototype page (0, 1, many slides)
```

## Desktop (≥ `sm`)

- [ ] Banyak slide: panah kiri/kanan tampil di tengah slide; dots tampil di bawah.
- [ ] Panah kiri/kanan memindahkan satu slide; dots ikut aktif dan melebar.
- [ ] Klik dot berpindah ke slide yang sesuai.
- [ ] Autoplay (4 detik di prototype) berjalan dan berhenti saat pointer di atas carousel.
- [ ] Tanpa loop: panah kiri `disabled` di slide pertama, panah kanan `disabled` di slide terakhir.
- [ ] Drag dengan mouse menggeser carousel dan snap kembali.
- [ ] Latar slide terang dan gelap: dot aktif maupun non-aktif tetap terlihat (ring gelap pada dot putih).

## Mobile (< `sm`)

- [ ] Panah disembunyikan; dots tetap tampil dan bisa di-tap.
- [ ] Swipe kiri/kanan berjalan natural (satu slide penuh per view).
- [ ] Tidak ada overflow horizontal: halaman tidak bisa digeser ke samping dan tidak muncul scrollbar horizontal (viewport carousel memakai `overflow-hidden`).
- [ ] Dots tidak terpotong; bila banyak slide, dots membungkus (`flex-wrap`).
- [ ] Dots tetap terbaca di slide berlatar terang (`bg-warm-cream`).

## Reduced motion

Aktifkan *Reduce motion* di OS (macOS: System Settings → Accessibility → Display → Reduce motion), lalu reload.

- [ ] Autoplay tidak berjalan.
- [ ] Perpindahan slide (drag/panah/dot) tidak beranimasi (durasi Embla 0).
- [ ] Transisi dots dan tombol dimatikan.
- [ ] Konten tetap bisa dinavigasi manual.

## Keyboard

- [ ] `Tab` dari luar masuk ke panah/dot (root carousel sendiri tidak menerima fokus, tidak ada `tabindex`).
- [ ] Saat fokus di dalam carousel, `ArrowLeft`/`ArrowRight` memindahkan slide.
- [ ] Di ujung tanpa loop, tombol panah yang tidak bisa bergerak tidak memblokir scroll halaman dengan tombol panah.
- [ ] `Enter`/`Space` pada dot atau panah memindahkan slide.

## Tanpa JavaScript

Matikan JavaScript di browser, lalu reload.

- [ ] Carousel dengan banyak slide menampilkan slide pertama saja (viewport `overflow-hidden`), tanpa dots/panah.
- [ ] Tidak ada error layout atau overflow horizontal.
- [ ] Konten slide pertama tetap terbaca dan dapat di-scroll vertikal.
- [ ] 0 slide: tidak ada bagian carousel yang dirender.
- [ ] 1 slide: konten tetap tampil tanpa kontrol.

Catatan: tanpa JS tidak ada autoplay, dots, panah, atau navigasi keyboard. Ini batasan yang diketahui; konten tetap dapat dibaca.

## Known limitations

- Label ARIA slide (`role="group"`, `aria-label="n of m"`) dipasang oleh client script, jadi tidak ada tanpa JS.
- Dots dibangun sekali saat init; `reInit` memperbarui state tetapi tidak membangun ulang jumlah dot bila jumlah slide berubah.
