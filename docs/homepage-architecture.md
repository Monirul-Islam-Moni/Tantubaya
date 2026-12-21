# TANTUBAYA — Homepage Architecture & User Journey

> Task 03 deliverable. Planning document only — no UI is implemented here and no dummy product data is created.
> This document defines the homepage structure for the TANTUBAYA premium international e-commerce frontend (Next.js App Router).

---

## 1. Guiding Principles

- **Aesop-led editorial restraint**, with Dior/COS/Nicobar as secondary references for layout rhythm and product presentation. Nothing is copied.
- **Product discovery first.** A visitor from the US, UK, or Europe should reach a product within one or two deliberate steps.
- **Minimal scrolling, minimal chrome.** Every section must earn its place. No filler banners, no popups, no carousels that hide content.
- **Square geometry everywhere.** Square cards, square 1:1 product imagery, square buttons. No border-radius.
- **Heritage, contemporary.** Bengali handloom is told through editorial typography and imagery, not decorative ornament.
- **Bilingual-ready typography.** Serif (Cormorant Garamond) for brand and headings; sans (Inter) for UI, navigation and body.
- **Mobile and desktop are equal citizens**, not a desktop design squeezed down.

All visual decisions use the Task 02 design tokens (`src/styles/tokens.css`) — no hardcoded values.

---

## 2. Homepage Section Hierarchy

Ordered top to bottom. Exactly **six** sections — the original list of seven was consolidated by merging the two story/craft sections into one editorial block (see §9).

1. **Header & Navigation**
2. **Hero**
3. **Featured Collections** (product discovery)
4. **Brand Story & Craftsmanship** (one editorial section, split into story + craft narrative)
5. **Featured Products**
6. **Footer**

---

## 3. Section Purposes & Content Requirements

### 3.1 Header & Navigation

**Purpose:** Orient the user instantly and expose the shortest path to products.

**Content requirements:**
- TANTUBAYA wordmark (serif, `--font-display`), linked to `/`.
- Primary navigation: **Shop**, **Collections**, **Our Story**, **Journal** (or equivalent), **Contact**.
- Utility actions: **Search**, **Account**, **Cart** (cart shows item count).
- Optional slim announcement bar **only** if it carries real value (e.g. international shipping notice). It must be dismissible and must not push content down on mobile after dismissal.

**Rules:**
- No mega-menus on the homepage. A simple dropdown or direct link is enough.
- Navigation is sticky on desktop and mobile with a light border, not a heavy bar.
- On mobile, navigation collapses into a full-height square-edged drawer.

### 3.2 Hero

**Purpose:** Introduce TANTUBAYA and the proposition in one screen, then send the user toward products.

**Content requirements:**
- One editorial image or image pair (square or stacked-square composition), no carousel.
- Serif display headline (`--fs-display`): short, brand-level, not promotional.
- One short supporting line (`--text-body-lg`, `--muted-foreground`): what TANTUBAYA is and who it is for.
- One primary CTA: **Explore the Collection** (square button, brand color).
- Optional secondary text link: **Our Story**.

**Rules:**
- No promotional discount banners.
- No autoplaying video in v1.
- No full-bleed image with text over it that hurts legibility; prefer a split layout.

### 3.3 Featured Collections

**Purpose:** Let users self-select by product family — the fastest route to what they want.

**Content requirements:**
- 3–4 collection tiles (e.g. Sarees, Handloom Fabrics, Home Textiles, New Arrivals — final taxonomy is content-owned).
- Each tile: square image, collection name, one-line description, link to collection page.
- Square corners, thin borders, no shadow exaggeration.

**Rules:**
- Grid only. No horizontal carousel on desktop.
- On mobile, a stacked list or 2-up grid — never hidden behind a swipe.

### 3.4 Brand Story & Craftsmanship (Editorial)

**Purpose:** Establish authenticity and justify premium positioning — this is the section that differentiates TANTUBAYA from a generic store.

**Content requirements:**
- One continuous editorial block, visually split into two halves on desktop:
  - **Story half:** the TANTUBAYA story — where the textiles come from, who makes them, why it matters.
  - **Craft half:** the handloom process — loom, weaver, dye, thread. Short, factual, non-mystical copy.
- Supporting imagery: square editorial photography (weaver, loom, textile detail).
- A single text link: **Read our story**.

**Rules:**
- This is *one* section, not two competing story blocks. On mobile the two halves stack with clear separation.
- No video required for v1. No parallax.

### 3.5 Featured Products

**Purpose:** Convert browsing intent into product views. This is the primary conversion surface on the homepage.

**Content requirements:**
- Section heading + a **View all** link.
- 4 product cards on desktop (2 on tablet, 2 on mobile), sourced from real product data when available.
- Each card: square 1:1 product image, product name (sans, `--text-body`), short descriptor, price (with currency formatting handled at data layer later).
- Square corners, hairline border, no badges unless content requires them.

**Rules:**
- No fake product data is to be created during Task 03; the layout is designed to consume real data later.
- No "quick add" on the homepage in v1 — it adds complexity and mobile friction. Clicking a card goes to the product page.

### 3.6 Footer

**Purpose:** Give international customers the practical information they need to trust and buy.

**Content requirements:**
- Column 1: **Shop** — collections and key categories.
- Column 2: **Company** — Our Story, Journal, Contact.
- Column 3: **Customer Care** — Shipping, Returns, Size Guide, FAQs, Track Order.
- Column 4: **Connect** — social links and newsletter signup (single field, square input, no popup).
- Legal row: copyright, Privacy Policy, Terms of Service.
- Optional: currency/locale selector for international customers.

**Rules:**
- No newsletter modal. The only signup is inline in the footer.
- No sitemap dump; keep it to essential links.

---

## 4. User Journey

### Primary journey — "I want to buy a saree"
1. Lands on hero → immediately sees one primary CTA.
2. Clicks **Explore the Collection** or a **Featured Collections** tile.
3. Reaches collection page → filters/sorts as needed.
4. Opens product page → adds to cart.

### Secondary journey — "I want to understand the brand first"
1. Lands on hero → clicks **Our Story** (hero link) or scrolls to **Brand Story & Craftsmanship**.
2. Reads the editorial block.
3. Returns to **Featured Products** or header **Shop** link.

### Trust journey — "Can I buy internationally?"
1. Scrolls to footer → finds **Shipping / Returns / FAQs**.
2. Uses the locale/currency selector if present.

### Shortcut journey — "I know what I want"
1. Uses header **Search** or **Shop** directly.
2. Reaches product or collection without touching the homepage body.

---

## 5. Desktop Layout Concept

```
┌──────────────────────────────────────────────────────────────┐
│ Header: wordmark · nav · search/account/cart  (sticky, thin)  │
├──────────────────────────────────────────────────────────────┤
│ Hero: split  —  editorial image (square)  |  headline + CTA   │
├──────────────────────────────────────────────────────────────┤
│ Featured Collections: 3–4 square tiles in a row               │
├──────────────────────────────────────────────────────────────┤
│ Brand Story & Craftsmanship: 2-column editorial block          │
│   (story text + image)  |  (craft text + image)                │
├──────────────────────────────────────────────────────────────┤
│ Featured Products: 4 square product cards in a row             │
├──────────────────────────────────────────────────────────────┤
│ Footer: 4 columns + legal row                                  │
└──────────────────────────────────────────────────────────────┘
```

- Content width: `--layout-content` (80rem) with `--layout-gutter`.
- Generous vertical rhythm using `--space-2xl` / `--space-3xl` between sections.
- Nothing centered for the sake of it; editorial asymmetry is allowed where it reads clearly.

---

## 6. Mobile Layout Concept

```
┌────────────────────────┐
│ Header: wordmark · menu │
├────────────────────────┤
│ Hero: stacked           │
│   headline               │
│   image (square)         │
│   supporting line        │
│   CTA (full width)       │
├────────────────────────┤
│ Featured Collections:    │
│   stacked or 2-up grid   │
├────────────────────────┤
│ Story & Craft: stacked   │
│   (story → craft)        │
├────────────────────────┤
│ Featured Products: 2-up  │
│   square cards           │
├────────────────────────┤
│ Footer: accordion groups │
└────────────────────────┘
```

- Navigation opens as a full-height drawer with square edges.
- Buttons are full-width or full-width-safe for comfortable tap targets (≥44px).
- No horizontal scrolling or hidden carousels.
- Sticky header remains thin; no giant logos.

---

## 7. Navigation Structure

```
Header
├─ Shop (→ /shop or /collections)
│   ├─ Collections (→ /collections)
│   └─ New Arrivals (→ /collections/new)
├─ Our Story (→ /about or /story)
├─ Journal (→ /journal, optional)
└─ Contact (→ /contact)

Utility
├─ Search (→ /search)
├─ Account (→ /account)
└─ Cart (→ /cart)  [with item count]

Footer
├─ Shop: collections + key categories
├─ Company: Our Story, Journal, Contact
├─ Customer Care: Shipping, Returns, Size Guide, FAQs, Track Order
└─ Connect: social links, newsletter signup, locale/currency selector
```

- Keep top-level items to 4–5. Deeper taxonomy lives on collection pages, not the homepage header.

---

## 8. Required Interactions & Animation Opportunities

### Interactions
- Header: sticky state, mobile drawer open/close, cart count update.
- Hero: CTA hover/focus states; no hover-dependent content.
- Collection tiles: full-tile link with visible focus ring.
- Product cards: whole-card link; hover reveals nothing essential (no hidden info).
- Newsletter: inline validation and clear success/error states.
- Locale/currency selector (if present): accessible select, square styling.
- All interactive elements have visible `:focus-visible` outlines from the token `--focus`.

### Animation (using Task 02 motion tokens only)
- Section entrance reveals: `motion-reveal` + `is-visible`, staggered with `motion-stagger-*` (max 3–5 items per group).
- Hero headline/image: `animate-rise` on first load, slow (`--duration-slow`), once.
- Card hover: restrained `motion-lift` (2px) on pointer-fine devices only.
- Header drawer: opacity/transform only, `--duration-base`.
- **No** parallax, no autoplay video, no looping motion, no hover animations on touch devices.
- `prefers-reduced-motion` collapses all of the above (already enforced globally).

---

## 9. Sections Intentionally Excluded (and why)

| Section | Decision | Reason |
|---|---|---|
| Separate "Craftsmanship" section distinct from "Brand Story" | **Merged** into one editorial block | Two adjacent story sections duplicate purpose, add scroll, and dilute the message. |
| Promotional banners / sale strips | **Excluded** | Breaks the Aesop-like restraint; feels discount-driven and cheapens a premium brand. |
| Popups / newsletter modals | **Excluded** | Intrusive; footer signup covers the need. |
| Testimonials / review carousel | **Excluded (for homepage)** | Adds noise and fake-data risk; belongs on product pages when real reviews exist. |
| Instagram / social grid | **Excluded** | Decorative, not conversion-focused; social links live in the footer. |
| "Best sellers" carousel | **Excluded** | Hidden content behind swipe; Featured Products covers discovery. |
| Lookbook / gallery slider | **Excluded (v1)** | High complexity, low homepage value; belongs on a dedicated Journal/Editorial page. |
| Multi-step hero carousel | **Excluded** | One clear hero message outperforms rotating slides. |
| Currency/geo popup | **Excluded** | Use an inline footer selector instead. |
| Blog teasers | **Excluded** | Journal link in nav/footer is enough; avoids clutter and dummy content. |

---

## 10. Open Questions for Later Tasks (not blocking)

- Final collection taxonomy (content team).
- Whether Journal ships in v1 or is deferred.
- Currency/locale strategy (routing vs cookie) — belongs to a future internationalization task.
- Product data source and pricing display — belongs to a future data task.

---

*End of Task 03 document.*
