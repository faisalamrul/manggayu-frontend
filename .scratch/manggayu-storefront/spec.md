# Manggayu Storefront — Product & Technical Specification

Status: ready-for-agent

## Problem Statement

Manggayu, an Indramayu-based mango food, beverage, and **Hampers** brand, needs a fast, SEO-focused, and responsive web storefront that showcases its **Products** authentically according to its brand guidelines. Currently, there is no web presence where visitors can explore individual **Products** in an interactive slide-by-slide showcase, compare **Variants** (size, weight, pack count, price, and shelf life), discover Indramayu's local mango farmer story, or initiate a pre-filled **Order Inquiry** via WhatsApp.

## Solution

Build a statically generated, responsive storefront in Bahasa Indonesia using Astro (SSG), TypeScript, Tailwind CSS, and Axios backed by dummy JSON data. The landing page presents Manggayu's brand identity and a swipeable **Product** showcase carousel (one slide per featured **Product**), supported by a filterable catalog and dedicated SEO-optimized detail pages for every **Product** and **Variant**, all wired through a typed Axios service layer ready for future backend API integration.

## User Stories

1. As a first-time visitor, I want to immediately see Manggayu's identity as "Oleh-Oleh Khas Indramayu" in the hero section, so that I understand what the brand offers and where it originates.
2. As a mobile visitor, I want the entire storefront layout, typography, and navigation to adapt cleanly to my screen size, so that I can browse comfortably without horizontal scrolling or tiny tap targets.
3. As a visitor on the landing page, I want to browse featured **Products** one slide at a time in an interactive carousel, so that I can focus on each food, beverage, and **Hampers** offering individually.
4. As a mobile visitor using the carousel, I want to swipe left and right naturally with touch gestures, so that navigating between **Product** slides feels native and responsive.
5. As a desktop visitor using the carousel, I want previous/next buttons, slide dot indicators, and keyboard arrow navigation, so that I can move between **Product** slides with a mouse or keyboard.
6. As a visitor browsing the carousel, I want to filter featured **Products** by **Category** (`minuman`, `makanan`, `hampers`), so that I can quickly find the type of mango product I am interested in.
7. As a visitor viewing a carousel slide, I want to see the **Product** photo, name, **Category**, starting price, shelf life, and a link to its detail page, so that I have enough context to decide whether to explore further.
8. As a shopper looking for multiple options, I want to visit a dedicated catalog page listing all **Products** with **Category** filtering, so that I can compare the full Manggayu lineup in one place.
9. As a shopper interested in a specific **Product**, I want to open a dedicated detail page for that **Product**, so that I can inspect its full description, ingredients, shelf life, and available **Variants**.
10. As an out-of-town gift buyer, I want to see each **Product**'s shelf life clearly displayed, so that I know whether it will stay fresh during shipping or travel.
11. As a shopper comparing sizes or pack counts, I want to select a **Variant** on the **Product** detail page and see the updated price and stock availability, so that I know the exact price before ordering.
12. As a gift buyer browsing **Hampers**, I want to see the list of bundled **Products** or **Variants** included in the package, so that I know what the recipient will receive.
13. As a buyer ready to purchase, I want to click an **Order Inquiry** button that opens WhatsApp with a pre-filled message containing the selected **Product** and **Variant**, so that I can order without typing details manually.
14. As a buyer who prefers e-commerce platforms, I want secondary links to Manggayu's Shopee and Tokopedia stores in the footer/CTA area, so that I can complete my purchase on my preferred marketplace.
15. As a visitor curious about product quality, I want to read Manggayu's story about Indramayu ("Kota Mangga") and its partnership with local farmers, so that I trust the authenticity and origin of the ingredients.
16. As a visitor with common questions about shipping, shelf life, or bulk **Hampers** orders, I want to expand an FAQ accordion on the landing page, so that I get immediate answers without contacting support.
17. As a search engine crawler, I want every page to serve pre-rendered semantic HTML with unique titles, meta descriptions, canonical URLs, Open Graph tags, and Schema.org JSON-LD (`Organization`, `Product`, `BreadcrumbList`, `FAQPage`), so that Manggayu pages index accurately and qualify for rich search results.
18. As a search engine crawler, I want an automatically generated XML sitemap and valid robots directives, so that all **Product** and catalog URLs are discovered efficiently.
19. As a developer maintaining the storefront, I want all **Product** data access to go through a typed Axios service layer reading local dummy JSON endpoints, so that swapping to a real REST API later requires changing configuration rather than UI components.

## Implementation Decisions

- **Static-First Rendering with Axios Service Boundary**: Pages are statically generated at build time (Astro SSG) for maximum SEO crawlability and Core Web Vitals performance, while all **Product** fetching is encapsulated in a typed Axios client and service module consuming local JSON endpoints.
- **Unified Catalog Entity**: All sellable items (beverages, snacks/pastries, and **Hampers**) share a single canonical `Product` model differentiated by `Category` (`minuman`, `makanan`, `hampers`), with `Variant` entries holding price, label, and stock status, and optional `bundleItems` for **Hampers**.
- **Brand Design Tokens**: Tailwind CSS is configured with Manggayu's exact brand palette (`#EAA023`, `#2E5A44`, `#A0522D`, `#FDF8F0`) and self-hosted `Lora` (display/headings) and `Plus Jakarta Sans` (body/UI) webfonts to avoid commercial font licensing issues and prevent layout shift.
- **Zero-Dependency Responsive Carousel**: The **Product** showcase carousel uses native CSS Scroll Snap paired with a lightweight Vanilla TypeScript controller for prev/next buttons, dot indicators, category filtering, and keyboard navigation, avoiding heavy third-party carousel bundles.
- **Seven-Section Landing Architecture**: The home route follows a fixed conversion funnel: Sticky Navbar → Hero Section → **Product** Showcase Carousel → Brand Story & Local Farmers → Quality Pillars → Testimonials & FAQ Accordion → WhatsApp CTA Banner & Footer.
- **Multi-Route SEO Structure**: Three primary route types (`/`, `/produk`, and `/produk/[slug]`) plus static JSON API endpoints and automated sitemap/robots generation.
- **Externalized Order Flow**: No in-app cart or payment gateway; **Order Inquiry** actions generate URL-encoded WhatsApp deep links pre-populated with the chosen **Product** and **Variant**, alongside static marketplace links.

## Testing Decisions

- **Testing Philosophy**: Tests must verify externally observable behavior (rendered HTML, SEO metadata, structured data validity, interactive carousel/variant DOM state, and service responses) rather than internal component implementation details.
- **Proposed Highest-Level Seams**:
  1. **Build & Rendered Output Seam (Primary)**: Run the Astro production build against the dummy JSON dataset and assert on the generated HTML pages (`/`, `/produk`, `/produk/[slug]`), verifying semantic headings, responsive layout classes, valid JSON-LD schemas (`Organization`, `Product`, `BreadcrumbList`, `FAQPage`), meta/OG/canonical tags, and sitemap output.
  2. **Axios Service Seam**: Test the **Product** service module against the local JSON contract to ensure valid `Product`/`Variant` mapping, category filtering, and error handling when a slug is missing.
  3. **Browser Interaction Seam (End-to-End / DOM)**: Verify responsive viewport rendering (mobile and desktop), carousel slide navigation (next/prev/dots/category filter), **Variant** selection price updates, and generated WhatsApp **Order Inquiry** URLs.
- **Prior Art**: This is a greenfield repository with no existing test suite; tests will be established alongside the initial Astro implementation.

## Out of Scope

- Backend server, database, CMS, or authentication system (dummy JSON endpoints only in this phase).
- Shopping cart, checkout flow, or payment gateway integration.
- Multi-language (i18n) support beyond Bahasa Indonesia.
- User accounts, order tracking, or live inventory management.

## Further Notes

- Brand guidelines, color palette, typography, and initial product lineup are derived from `Manggayu Brand Guideline.pdf`.
- Canonical domain terminology is maintained in `GLOSSARY.md`.
