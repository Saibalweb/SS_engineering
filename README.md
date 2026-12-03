# SS Engineering Works — Client Website

> **Client project:** A production website and digital product catalogue for **SS Engineering Works**, a precision parts manufacturer in Howrah, West Bengal. Built around the client's real products, B2B buyers and WhatsApp-led sales workflow — not a demo template.

<p align="center">
  <a href="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/docs/preview/ssengineering_preview_image.png">
    <img
      src="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/docs/preview/ssengineering_preview_image.png"
      alt="SS Engineering Works website homepage preview"
      width="900"
    />
  </a>
</p>

<p align="center">
  <em>Homepage preview — click to open the full image.</em>
</p>

## Overview

SS Engineering Works manufactures electrical, mechanical, surgical and rail spare parts. The website gives the workshop a credible online presence, a browsable product catalogue and a direct enquiry path for procurement teams.

| Item               | Details                                               |
| ------------------ | ----------------------------------------------------- |
| **Client**         | SS Engineering Works                                  |
| **Location**       | Sadatpur, Bargachia, Howrah, West Bengal — 711404     |
| **GSTIN**          | 19CMSPP2682M1ZZ                                       |
| **Project type**   | Client website and product catalogue                  |
| **Catalogue**      | 20 products with individual detail pages              |
| **Primary action** | WhatsApp enquiry, phone call or email                 |
| **Audience**       | B2B buyers, engineers, vendors and industrial clients |

## Why it was built

- **Give buyers a proper showcase.** Precision parts buyers want to see a supplier's work before starting a conversation. The catalogue provides a shareable, professional reference.
- **Match the real sales process.** Most orders are custom or made to drawing, so prices and lead times depend on the requirement. The site sends serious enquiries straight to WhatsApp or a call instead of forcing an online checkout.
- **Keep maintenance simple.** Products and company details live in structured data files, so the client's catalogue can be updated without a CMS or database.
- **Build local trust.** The address, GSTIN, phone numbers, product capability and structured search data help buyers verify the business.

## What's included

- **Core pages:** Home, Products, About, Contact and a friendly 404 page.
- **Catalogue:** 20 products with references, descriptions, images, specifications, applications and materials.
- **Product browsing:** instant search, featured filtering, live result counts and related products.
- **Product details:** image gallery, specification table, typical applications and pre-filled WhatsApp enquiry with the part reference.
- **Contact flow:** click-to-call, email and WhatsApp actions throughout the site, plus a floating WhatsApp button.
- **Design:** responsive layout, sticky navigation, mobile menu, clear typography and a clean industrial visual style.
- **Sharing:** product share actions, Open Graph previews and structured business/product data for search engines.
- **Performance and accessibility:** static pages, self-hosted fonts, optimised images, keyboard controls, visible focus states and reduced-motion support.
- **No backend:** no forms, database, accounts or customer data storage.

## Preview walkthrough

<p align="center">
  <a href="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/docs/preview/ssengineering_preview_video.gif">
    <img
      src="https://raw.githubusercontent.com/Saibalweb/SS_engineering/master/docs/preview/ssengineering_preview_video.gif"
      alt="Animated walkthrough of the SS Engineering Works website"
      width="900"
    />
  </a>
</p>

<p align="center">
  <em>Animated preview (GIF) — click to open the original file.</em>
</p>

## Tech stack

- **Astro 5** for static, pre-rendered pages.
- **Tailwind CSS 4** for styling.
- **TypeScript** for typed site and catalogue data.
- **Lucide** icons through `astro-icon`.
- **Fontsource** for self-hosted Sora, Inter and JetBrains Mono fonts.
- **Sharp** for generating product social preview images.

The site has no React, Vue, Svelte, database or server runtime. Everything is generated as static HTML at build time.

## Project structure

```text
src/
├── components/        # Shared page sections and UI components
├── data/
│   ├── site.ts        # Company details, navigation, sectors, machines and values
│   └── products.ts    # Product catalogue and related-product logic
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   ├── about.astro
│   ├── contact.astro
│   ├── 404.astro
│   └── products/
│       ├── index.astro
│       └── [slug].astro
└── styles/
    └── global.css     # Colours, typography, spacing and design tokens

public/images/         # Product, hero, workshop and social preview images
docs/preview/          # README preview image and walkthrough GIF (not deployed)
scripts/generate-og.mjs # Product social preview image generator
```

## Data modes

Company contact details switch with `PUBLIC_DATA_MODE` at build time (see `.env.example`):

```bash
# Client's real details
PUBLIC_DATA_MODE=production

# Placeholder contact details for public previews/demos
PUBLIC_DATA_MODE=preview
```

`demo` is accepted as an alias for `preview`. The company name, tagline, product catalogue and product images stay the same in both modes. In preview mode, address, GSTIN, phones, email, hours, WhatsApp number and the contact map are replaced with placeholders.

## Updating content

- **Company details:** edit the client and preview profiles in `src/data/site.ts`, plus navigation, sectors, machines and values.
- **Products:** edit `src/data/products.ts` and add images under `public/images/products/<slug>/`.
- **Social previews:** run `npm run og:generate` after product changes.
- **Validation:** run `npm run check` and `npm run lint` before publishing.

## Scope

The site is an enquiry-first catalogue. It intentionally excludes e-commerce, payments, contact forms, user accounts, a CMS and analytics tracking. Visitors browse the products and contact the workshop directly.

## Ownership

This is a **client project** for SS Engineering Works. The design, content, brand assets and implementation are for the client's business use. The repository is marked `UNLICENSED`; it is not an open-source template and should not be reused without permission.
