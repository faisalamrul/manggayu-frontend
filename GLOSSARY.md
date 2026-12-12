# Manggayu Storefront

Domain language for the Manggayu product showcase and oleh-oleh catalog representing mango-based food, beverages, and gift packages from Indramayu.

## Language

**Product**:
Any sellable item in the Manggayu catalog, categorized under **Category** (`minuman`, `makanan`, or `hampers`).
_Avoid_: Item, SKU, merchandise

**Category**:
The primary classification of a **Product**: `minuman` (mango beverages), `makanan` (processed mango foods such as keripik, dodol, pie, manisan), or `hampers` (curated gift packages).
_Avoid_: Type, group, tag

**Hampers**:
A **Product** in the `hampers` **Category** that bundles multiple individual **Products** or **Variants** into a single gift package.
_Avoid_: Bundle, combo, parcel

**Variant**:
A specific purchasable option of a **Product** defined by size, weight, or pack count (for example, `250ml`, `150g`, or `Isi 4 pcs`), with its own price and stock status.
_Avoid_: Option, SKU, size

**Order Inquiry**:
A pre-filled purchase or store inquiry initiated by a visitor toward an external sales channel (WhatsApp or marketplace), optionally targeting a specific **Product** and **Variant**.
_Avoid_: Checkout, cart, transaction

**Hero Slide**:
A promotional panel in the storefront hero carousel, combining a background image with overlaid campaign copy.
_Avoid_: Banner, slide (alone)

**Product Slide**:
A panel in the product showcase carousel that presents one **Product** or a group of **Products**.
_Avoid_: Slide (alone), card
