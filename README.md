# SS Engineering Works — Precision Parts Website

> **Client project:** A production marketing website and digital product catalogue built for **SS Engineering Works**, a precision parts manufacturer based in Sadatpur, Howrah, West Bengal, India. This is not a demo template — it was designed and developed around the client's real business, catalogue, contact workflow and B2B buyer journey.

<p align="center">
  <a href="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/public/preview/ssengineering_preview_image.png">
    <img
      src="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/public/preview/ssengineering_preview_image.png"
      alt="SS Engineering Works website homepage preview"
      width="900"
    />
  </a>
</p>

<p align="center">
  <em>Homepage preview — click the image to open the full-resolution version.</em>
</p>

---

## Project snapshot

| Item                   | Details                                                                         |
| ---------------------- | ------------------------------------------------------------------------------- |
| **Client**             | SS Engineering Works                                                            |
| **Industry**           | Precision manufacturing — electrical, mechanical, surgical and rail spare parts |
| **Location**           | Vill-Sadatpur, PO-Bargachia, Dist-Howrah, West Bengal — 711404                  |
| **GSTIN**              | 19CMSPP2682M1ZZ                                                                 |
| **Project type**       | Client website, product catalogue and lead-generation site                      |
| **Audience**           | B2B procurement teams, engineers, vendors and industrial buyers                 |
| **Primary conversion** | WhatsApp enquiry / direct phone call                                            |
| **Architecture**       | Fully static, pre-rendered Astro site                                           |
| **Catalogue**          | 20 product detail pages with searchable listing                                 |
| **Deployment target**  | Static hosting, configured for Cloudflare Pages                                 |
| **Repository**         | `Saibalweb/SS_engineering`                                                      |

---

## Why this project was built

SS Engineering Works is a small, capability-focused machining workshop serving four demanding sectors: **electrical, mechanical, surgical and rail spare parts**. The business already had the technical capability, machinery and client relationships, but no proper digital presence that reflected the quality and precision of its work.

The project was created to solve several practical, client-side problems:

### 1. B2B buyers needed a credible place to inspect parts

Buyers sourcing precision components want to see the type of work a manufacturer can produce before starting a conversation. A professional catalogue gives the client a shareable, trustworthy reference that works across WhatsApp, email and in-person discussions.

### 2. The sales process is conversation-led, not checkout-led

Industrial spare parts are often made to drawing, sample or custom specification. Prices, tolerances, materials and lead times depend on the requirement. Building an e-commerce checkout would have added complexity without matching how the client actually sells. The site therefore routes every serious enquiry directly to **WhatsApp, phone or email** with the selected part reference pre-filled where possible.

### 3. The client needed a digital catalogue they could actually maintain

The catalogue is stored as typed data in the repository rather than in a database or an expensive CMS. Product names, references, descriptions, specifications, applications and images can be updated directly, then rebuilt and deployed. This keeps ongoing operating costs and maintenance low while keeping the site fast.

### 4. Local credibility and discoverability matter

For a Howrah-based manufacturer, buyers often verify a supplier through its address, GSTIN, contact numbers and visible product capability. The site brings those trust signals together in a clean, modern presentation and supports local SEO with structured business data.

### 5. A lightweight site fits the client's reality

The workshop does not need a full-time web team, a backend server or an analytics stack. A fully static website is inexpensive to host, fast on mobile networks, difficult to break and simple to deploy through Git.

---

## Purpose and goals

The website has five clear goals:

1. **Present the business professionally** — establish a modern, credible identity for a micro precision workshop competing for B2B attention.
2. **Showcase manufacturing capability** — communicate the four sectors served and the type of machined components produced.
3. **Make the catalogue easy to browse** — give buyers a searchable, filterable product list with dedicated detail pages.
4. **Reduce enquiry friction** — provide direct WhatsApp, call and email actions with part references embedded in messages.
5. **Build local search and sharing credibility** — include the workshop address, GSTIN, contact details, structured data and shareable product pages.

The site deliberately does **not** attempt to become an online store. It is an enquiry-first catalogue built around the client's existing sales workflow.

---

## Animated walkthrough

The preview below shows the responsive browsing experience, product pages and interaction flow.

<p align="center">
  <a href="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/public/preview/ssengineering_preview_video.gif">
    <img
      src="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/public/preview/ssengineering_preview_video.gif"
      alt="Animated walkthrough of the SS Engineering Works website"
      width="900"
    />
  </a>
</p>

<p align="center">
  <em>Animated preview (GIF) — click to open the original file.</em>
</p>

---

## What the website includes

### Pages

| Route                | Purpose                                                                         |
| -------------------- | ------------------------------------------------------------------------------- |
| `/`                  | Homepage with hero, capability overview, featured products and contact CTA      |
| `/products`          | Searchable catalogue with featured filtering and live result count              |
| `/products/[slug]`   | 20 statically generated product detail pages                                    |
| `/about`             | Workshop story, facility, machine list and working principles                   |
| `/contact`           | Address, GSTIN, phone numbers, email, hours, map link and WhatsApp enquiry card |
| `/404`               | Friendly fallback page with routes back to the catalogue and contact options    |
| `/robots.txt`        | Dynamically generated robots file with sitemap reference                        |
| `/sitemap-index.xml` | Generated through `@astrojs/sitemap`                                            |

### Catalogue experience

- 20 products with unique references, descriptions, galleries, specifications, applications, materials, MOQ and lead-time guidance.
- Responsive product cards with image, reference, short description and featured status.
- Instant client-side search across product name, reference, description and tags.
- All / Featured filtering with an accessible pressed state.
- Live result count and a calm empty state with a reset action.
- Product detail pages with swipeable image galleries, thumbnail controls, keyboard navigation and screen-reader status announcements.
- Related products selected by shared tags.
- Pre-filled WhatsApp enquiry messages that include the product name and reference.
- Product sharing via native share sheet, WhatsApp, email or copy-link fallback.

### Conversion and contact

- Sticky glass navigation with phone number and quote CTA.
- Floating WhatsApp action available across the site.
- Amber CTA band with a direct drawing-review message.
- `tel:`, `mailto:` and `wa.me` links only — no form backend and no stored customer data.
- Contact page map card linking directly to the workshop location in Google Maps.
- Mobile menu with phone, email, quote and WhatsApp actions.

### Design and interaction

- Light, calm "SaaS-industrial" visual system rather than a dated factory catalogue look.
- Navy, blue and amber palette with soft surfaces, subtle borders and restrained shadows.
- Self-hosted **Sora** headings, **Inter** body text and **JetBrains Mono** for part references, GSTIN and technical labels.
- Blueprint-style background grid and soft surface treatments.
- Responsive layouts from mobile through desktop.
- Reduced-motion handling and visible focus styles.
- Accessible skip link, semantic landmarks, ARIA labels and keyboard-operable interactions.

### SEO and sharing

- Per-page titles, meta descriptions and canonical URLs.
- Open Graph and Twitter card metadata.
- Default Open Graph image plus automatically generated per-product OG images.
- JSON-LD `LocalBusiness` data with address, phones, email and GSTIN.
- JSON-LD `Product` and `BreadcrumbList` data on product detail pages.
- XML sitemap and dynamic `robots.txt`.
- Static HTML output for reliable crawling.
- Product sharing with a generated 1200 × 630 preview image.

### Performance and accessibility

- Fully static HTML with no UI framework hydration.
- Small, focused inline scripts for search, filtering, mobile navigation, gallery and sharing.
- Self-hosted fonts to avoid third-party font requests.
- Lazy-loaded product images with explicit dimensions to reduce layout shift.
- Responsive hero image with `srcset` and `sizes`.
- Local image assets served from the site's own static output.
- Focus-visible states, keyboard gallery controls, ARIA live regions and reduced-motion support.
- No analytics scripts, tracking pixels or unnecessary third-party embeds.

---

## Tech stack

| Layer               | Technology                                                         |
| ------------------- | ------------------------------------------------------------------ |
| Framework           | [Astro 5](https://astro.build/)                                    |
| Styling             | [Tailwind CSS 4](https://tailwindcss.com/) through the Vite plugin |
| Language            | TypeScript                                                         |
| Icons               | `astro-icon` with Lucide icons                                     |
| Fonts               | Fontsource — Sora, Inter, JetBrains Mono                           |
| Image processing    | Sharp (used by the OG image generator)                             |
| SEO                 | `@astrojs/sitemap`, custom metadata components and JSON-LD         |
| Linting             | ESLint + `eslint-plugin-astro` + `eslint-plugin-jsx-a11y`          |
| Formatting          | Prettier with Astro and Tailwind plugins                           |
| Build output        | Static `dist/` directory                                           |
| Runtime requirement | Node.js `>=20.3.0` (`.nvmrc` pins Node 20)                         |

There is no React, Vue, Svelte, database, authentication layer or server runtime. Astro pre-renders the entire site at build time.

---

## Project structure

```text
SS_engineering/
├── public/
│   ├── favicon.svg
│   ├── images/
│   │   ├── contact/          # Map preview image
│   │   ├── hero/             # Responsive homepage hero images
│   │   ├── og/               # Default and per-product Open Graph images
│   │   ├── products/         # Product photography grouped by slug
│   │   └── workshop/         # Workshop imagery
│   └── preview/              # README preview image and animated walkthrough
├── scripts/
│   └── generate-og.mjs       # Generates per-product OG images with Sharp
├── src/
│   ├── components/
│   │   ├── ui/               # Buttons, cards, breadcrumbs, sharing, icons
│   │   ├── CtaBand.astro
│   │   ├── Seo.astro
│   │   ├── SiteFooter.astro
│   │   ├── SiteHeader.astro
│   │   ├── SpecTable.astro
│   │   └── WhatsAppFloat.astro
│   ├── data/
│   │   ├── products.ts       # Catalogue data and query helpers
│   │   └── site.ts           # Company details, navigation, categories, machines, values
│   ├── layouts/
│   │   └── BaseLayout.astro  # Global head, business JSON-LD, navigation and footer
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── 404.astro
│   │   ├── robots.txt.ts
│   │   └── products/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/
│       └── global.css        # Design tokens, base styles and utilities
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── eslint.config.js
├── .prettierrc.json
└── .env.example
```

---

## Content and data model

The site keeps content close to the code so the client can make changes without a CMS.

### Company content — `src/data/site.ts`

This file is the single source of truth for:

- Company name, tagline and description.
- Workshop address and Google Maps link.
- GSTIN.
- Phone numbers and WhatsApp number.
- Email address, working hours and site URL.
- Navigation labels.
- The four manufacturing sectors.
- Machine list and company values.

### Product catalogue — `src/data/products.ts`

Each product follows a typed structure:

```ts
interface Product {
  slug: string;
  name: string;
  ref: string;
  shortDesc: string;
  description: string;
  image: ProductImage;
  gallery: ProductImage[];
  specs: ProductSpec[];
  applications: string[];
  materials: string[];
  moq: string;
  leadTime: string;
  featured: boolean;
  tags: string[];
}
```

The file also exports helpers for featured products, lookup by slug and related-product ranking. Astro uses the product array to generate every detail page at build time.

### Adding or updating a product

1. Add product images under `public/images/products/<slug>/`.
2. Update the product entry in `src/data/products.ts`.
3. Run `npm run og:generate` to regenerate the product Open Graph images.
4. Run `npm run check`, `npm run lint` and `npm run build`.
5. Commit and deploy.

---

## Getting started

### Prerequisites

- Node.js `>=20.3.0`
- npm

### Install and run locally

```bash
git clone https://github.com/Saibalweb/SS_engineering.git
cd SS_engineering
npm install
cp .env.example .env
npm run dev
```

The development server starts at `http://localhost:4321`.

### Environment variables

Create a `.env` file from `.env.example`:

```bash
PUBLIC_SITE_URL=https://ss-engineering.pages.dev
```

`PUBLIC_SITE_URL` is used for canonical URLs, Open Graph URLs, the sitemap, robots file and structured data. Set it to the client's final production domain before deploying.

### Available scripts

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Starts the Astro development server                |
| `npm run start`        | Alias for `npm run dev`                            |
| `npm run build`        | Builds the static site into `dist/`                |
| `npm run preview`      | Previews the production build locally              |
| `npm run check`        | Runs Astro and TypeScript checks                   |
| `npm run lint`         | Runs ESLint                                        |
| `npm run lint:fix`     | Runs ESLint with automatic fixes                   |
| `npm run format`       | Formats files with Prettier                        |
| `npm run format:check` | Checks formatting without writing                  |
| `npm run og:generate`  | Generates per-product 1200 × 630 Open Graph images |

---

## Build and deployment

The site is fully static and can be hosted on Cloudflare Pages or any static host.

### Cloudflare Pages configuration

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `20` (also enforced by `.nvmrc` and `package.json`)
- **Environment variable:** `PUBLIC_SITE_URL` set to the production domain

Cloudflare Pages can connect directly to the GitHub repository for automatic preview and production deployments.

### Manual build

```bash
npm install
npm run check
npm run lint
npm run build
```

Deploy the generated `dist/` directory to the chosen static host.

---

## Project scope

### Included

- A complete four-page business website plus catalogue detail pages.
- A static, searchable 20-product catalogue.
- WhatsApp-, phone- and email-led enquiry flows.
- Responsive design with mobile navigation.
- SEO metadata, structured data, sitemap and robots file.
- Per-product social sharing images and product sharing actions.
- Accessibility and reduced-motion support.

### Deliberately excluded

- E-commerce, cart, payments and order tracking.
- Contact form backend, database or CRM integration.
- User accounts or authentication.
- A self-serve CMS in the current version.
- Analytics and tracking scripts.
- Multi-language content.

These exclusions are intentional. The client's workflow is relationship- and enquiry-driven, so the site focuses on credibility, product discovery and starting a direct conversation.

---

## Project status

The first version of the client website is implemented with:

- All core pages and navigation.
- 20 product catalogue entries and generated detail pages.
- Responsive and mobile-first layouts.
- Product search, featured filtering and gallery interactions.
- SEO, Open Graph and structured data.
- Generated per-product social preview images.
- Static build and deployment configuration.

---

## Ownership and usage

This is a **client project** for SS Engineering Works. The design, content, brand assets and implementation are intended for the client's business use. The repository is marked `UNLICENSED` in `package.json`; it is not an open-source starter template and should not be reused or redistributed without permission.

For project-specific changes, update the client data in `src/data/site.ts` and `src/data/products.ts`, verify the build, and deploy the generated static site.
