# SS Engineering Works — Website Plan

Status: draft for approval · Stack: Astro + Tailwind · Host: Cloudflare Pages
Last updated: 2026-11-25

---

## 1. Overview & goals

A simple, fast, 4-page portfolio / catalogue site for a micro precision-parts
manufacturer. Primary job: let B2B buyers and vendors quickly understand the
four product sectors, browse ~20 parts, and start a WhatsApp/call conversation.
Secondary: local SEO credibility (Howrah, West Bengal) with address + GSTIN.

Non-goals for v1: e-commerce/checkout, contact-form backend, analytics,
multi-language, owner self-serve CMS.

---

## 2. Confirmed decisions

| Area | Decision |
|---|---|
| Company | SS Engineering Works |
| Tagline | Manufacturer of Electrical, Mechanical, Surgical & Rail Spare Parts |
| Logo | None — build "SS" monogram + wordmark |
| Address | Vill-Sadatpur, PO-Bargachia, Dist-Howrah, West Bengal — 711404 |
| GSTIN | 19CMSPP2682M1ZZ |
| Phone | +91 96096 44913 · +91 96472 88953 _(first number is 11 digits — confirm)_ |
| Email | demo `info@ssengineeringworks.in` (placeholder) |
| Catalogue | ~20 products, 4 categories, cards + detail pages |
| Theme | Light, navy-blue + amber, modern "SaaS-industrial" with soft glass |
| Language | English |
| Stack | Astro + Tailwind, fully static |
| Hosting | Cloudflare Pages (GitHub-connected, auto-deploy) |
| Contact | Phone / WhatsApp / email redirects only — no form |
| Analytics | None |
| Images | Static placeholders in repo for v1 |

---

## 3. Open questions / TODO

- [ ] Confirm the 10-digit first phone number (`96472889953` is 11 digits).
- [ ] Real email address (currently demo).
- [ ] Domain name (use `*.pages.dev` until owned).
- [ ] Real product list + specs (currently 20 placeholders).
- [ ] Real machine list (currently placeholder: lathe, milling, drill press,
      surface grinder, welding).
- [ ] Business hours.
- [ ] Real photos of workshop / machines / parts (none yet).
- [ ] Any client names/logos (clients strip hidden by default until available).

---

## 4. Brand & content brief

- Positioning: small, precise, four-sector capability from a single workshop.
- Voice: precise and confident, short sentences; show engineering specifics
  (materials, tolerances, part refs) without jargon overload.
- Key proof points: 4 sectors, 4–5 machines, custom + bulk, GSTIN verified,
  Howrah location.

---

## 5. Design system

### Colour tokens
| Token | Value |
|---|---|
| Background | `#F7F9FC` |
| Surface | `#FFFFFF` |
| Ink | `#0B1730` |
| Muted | `#5C6B85` |
| Primary navy | `#17326B` (hover `#12264F`) |
| Bright blue (gradient/links) | `#2563EB` |
| Accent amber (CTA) | `#F59E0B` (hover `#D97706`) |
| Border | `rgba(11,23,48,0.08)` |
| Glass card | `rgba(255,255,255,0.65)` + `backdrop-blur(14px)` + `1px rgba(255,255,255,0.7)` |
| Background mesh | pale `#EAF1FF`, radial blue 6% + amber 6% blobs, faint 32px grid |

### Typography
- Headings: **Sora**
- Body: **Inter**
- Specs / part refs / GSTIN: **JetBrains Mono**
- Self-host via `@fontsource`; clear scale, tight heading tracking.

### Shape, elevation, motion
- Radius: cards 20px · inputs 12px · pills full
- Shadow resting `0 8px 24px rgba(11,23,48,.06)`; hover `0 12px 32px rgba(11,23,48,.10)` + `translateY(-2px)`
- Motion 180ms ease-out; scroll-reveal + stat counters via IntersectionObserver;
  honour `prefers-reduced-motion`
- Container 1200px; section rhythm 96–128px
- Icons: Lucide

### Modern "SaaS-industrial" cues (restrained)
One eyebrow per hero only · simple capability cards (no counts) · sticky glass
nav · category pill filters · single amber CTA band · mono for refs/GSTIN only ·
subtle grid lines · generous whitespace.

### Avoid
Dated dark factory hero, stock hardhat imagery, heavy gradients, clutter,
skeuomorphic machine graphics, **stat/metric strips, counters, live-ticker
widgets, badge/pill clutter, "SECTION 01 //" labels, and invented facts**.

---

## 6. Site map & page specs

Nav (glass sticky, all pages): monogram "SS" + name · Home · Products · About ·
Contact · phone · amber **Get a quote** (WhatsApp). Nothing else — no dropdowns,
no search icon. Sticky WhatsApp float on every page.

### Home — keep it calm: 4 sections, no stat/metric strip
1. Hero — small eyebrow "Precision parts manufacturer · Howrah, West Bengal";
   H1 "Precision components for electrical, mechanical, surgical & rail
   applications"; one short supporting line; CTAs Explore catalogue /
   Chat on WhatsApp. Right side: ONE simple soft-glass visual (single card or
   minimal technical illustration). No pills, badges, spec chips or ticker.
2. Capability cards — 4 simple cards (Electrical / Mechanical / Surgical /
   Rail Spare Parts): icon, title, one line, "View parts" link. No counts.
3. Featured parts — 4 simple cards: image, name, one line, "View" link.
4. Contact CTA band — short line + address + phone + WhatsApp button.
   Footer — company + address + GSTIN; links; contact.

Deliberately omitted from Home (moved to About or cut): stat/metric strip,
process steps, materials chips, clients strip, live-production widgets.

### Products
Title + count · sticky filter bar (All / Electrical / Mechanical / Surgical /
Rail + search) · responsive card grid (1/2/3/4 cols) · empty state · CTA.

### Product detail
Breadcrumb · image + thumbnails · category · title · part ref · short desc ·
mono spec table (Material, Size, Tolerance, Finish, Standard, MOQ, Lead time) ·
applications · dual CTA (WhatsApp prefilled with part + ref, Call) · related
parts. JSON-LD Product + Breadcrumb.

### About
Eyebrow + headline "A micro workshop serving four industries from Howrah" ·
story + workshop photo placeholder · machines grid (5 tiles) · quality process
timeline · values row · light team note · clients (hidden) · CTA band.

### Contact
Left: address, GSTIN (mono), two phones (`tel:`), email (`mailto:`), hours
placeholder, map embed placeholder. Right: glass "Send your drawing on
WhatsApp" card + "Prefer to call?" action. No form.

### 404
Friendly message + links to catalogue/home.

---

## 7. Product catalogue data model

Per product (MD/JSON content collection):
`slug, name, category, ref, shortDesc, image, gallery[], specs{key:value},
applications[], materials[], moq, leadTime, featured, tags[]`

Categories: `electrical | mechanical | surgical | rail`

Placeholder catalogue (5 per category, replace with real data):
- Electrical: Brass Cable Glands, Earthing Clamps, Busbar Supports,
  Copper Terminal Lugs, DIN Rail Brackets
- Mechanical: CNC Turned Shafts, Precision Brackets, Sprockets & Gears,
  Custom Fasteners, Machined Bushes
- Surgical: SS Instrument Handles, Surgical Clamps, Instrument Trays,
  Forcep Components, Scissor Blanks
- Rail: Rail Clips, Fish Plate Liners, Rail Insulators, Tie Bars,
  Track Fastening Components

---

## 8. Technical architecture

- Astro static output; Tailwind for styling; content collections for products.
- No UI framework. One small inline script handles: mobile nav, filter + search
  (data attributes), scroll-reveal, counters. Near-zero JS.

```
src/
  layouts/BaseLayout.astro        # head/SEO, nav, footer, WhatsApp float
  pages/
    index.astro  products/index.astro  products/[slug].astro
    about.astro  contact.astro  404.astro
  components/
    Nav.astro Footer.astro Hero.astro StatStrip.astro CategoryBento.astro
    ProductCard.astro ProductGrid.astro FilterBar.astro SpecTable.astro
    ProcessSteps.astro ClientStrip.astro CtaBand.astro WhatsAppFloat.astro
    SectionHeading.astro GlassCard.astro Breadcrumbs.astro Seo.astro
  content/config.ts               # zod product schema
  content/products/*.md           # 20 product files
  data/site.ts                    # company, nav, categories, machines, clients
  styles/global.css               # tailwind layers + tokens
public/images/{products,workshop,og}
astro.config.mjs  tailwind.config.mjs
```

`astro.config.mjs`: enable `@astrojs/sitemap`; `site:` placeholder until domain.

---

## 9. SEO, accessibility, performance

- Titles/meta templates, canonical, OG/Twitter (placeholder OG image),
  sitemap, robots.
- JSON-LD: Organization/LocalBusiness (address, phones, GSTIN identifier)
  globally; Product + BreadcrumbList on detail pages.
- A11y: AA contrast, visible amber/navy focus rings, alt text, keyboard-operable
  filters, semantic landmarks.
- Perf: static HTML, self-hosted fonts, lazy images with width/height,
  Tailwind purge.

---

## 10. Media & CMS strategy (phased)

- **Phase 1 (v1):** static images in repo → Astro `<Image>` build-time
  optimisation → Cloudflare CDN. No CMS.
- **Phase 2 (only if owner self-serve needed):** Sveltia/Decap CMS + Cloudflare
  Worker OAuth (GitHub backend) + owner added as GitHub collaborator. Invite/
  revoke controlled; no public upload. Media still in repo.
- **Phase 3 (only if it grows):** migrate media to Cloudflare Images or R2
  (storage + transforms; the CDN is already Cloudflare).
- Media rules: keep `<25 MiB/file`, compress to ~<500 KB, max ~2000px.

---

## 11. Checkpoint roadmap

| CP | Deliverable | Done when |
|---|---|---|
| CP0 | Content & asset intake | Real product list, machine list, email confirmed |
| CP1 | Design system + Stitch screens approved | All 5 screens signed off |
| CP2 | Astro+Tailwind scaffold, tokens, layout/nav/footer | Runs locally, responsive shell |
| CP3 | Home page | All sections, placeholders wired |
| CP4 | Products listing + filter + 20 detail pages | Filter/search works, JSON-LD valid |
| CP5 | About + Contact + 404 | Content complete, map placeholder |
| CP6 | SEO/a11y/perf/mobile QA | Lighthouse mobile >= 95, no console errors |
| CP7 | Cloudflare Pages deploy | Live on *.pages.dev; custom domain later |
| CP8 (opt.) | CMS + Worker OAuth | Owner logs in, edits a product |

---

## 12. Cloudflare Pages deployment

1. Push repo to GitHub.
2. Cloudflare Pages → connect repo → framework **Astro**.
3. Build `npm run build`; output `dist`; env `NODE_VERSION=20`.
4. Preview on `*.pages.dev`.
5. Later: add custom domain + DNS in Cloudflare.
No analytics (per decision).

---

## 13. Stitch design prompts

Stitch over-populates by default — it invents stats, certifications, ticker
widgets and badge clutter. Always paste the **Design constraints** and
**Verified facts** blocks first, then the screen prompt. Repeat the constraints
whenever a screen drifts.

### A. Design constraints (paste with every prompt)
```text
DESIGN CONSTRAINTS — follow strictly.
- Calm, minimal, editorial. Lots of negative space; fewer elements, larger gaps.
- Desktop section vertical padding 120-160px; content max-width ~1120px.
- Each section: one headline + at most one supporting line + one action.
- Maximum ~4 content sections per page. Do not crowd the page.
- HARD RULE: NO stat/metric rows or counters anywhere (no "28+ years",
  "±0.01 mm", "450k+", "99.4%" type blocks).
- Do NOT invent any facts, numbers, years, certifications, client names,
  part numbers, tolerances, MOQ or statistics. Use ONLY the verified facts.
- Do NOT add: live-production tickers, "live cell" cards, animated counters,
  badges, confidence pills, "SECTION 01 //" eyebrow labels, "XX+ parts" counts,
  scattered micro uppercase mono labels, or multiple competing CTAs.
- Text: max ~16 words per card description; no dense paragraphs.
- Nav: only Home, Products, About, Contact + phone + one primary button.
  No dropdowns, no search icon, no extra tabs.
- One accent color only (amber) for primary CTAs.
- Cards: one image, one title, one short line, optional one link. No chip stacks.
- Mono font ONLY for part refs and GSTIN. Do not scatter small uppercase labels.
- Avoid decorative arrows, gradient text, and an icon in every row.
```

### B. Verified facts (do not alter or add)
```text
Company: SS Engineering Works
Tagline: Manufacturer of Electrical, Mechanical, Surgical & Rail Spare Parts
Location: Vill-Sadatpur, PO-Bargachia, Dist-Howrah, West Bengal 711404
GSTIN: 19CMSPP2682M1ZZ
Phones: +91 96096 44913 · +91 96472 88953
Email: info@ssengineeringworks.in (demo placeholder)
Categories: Electrical, Mechanical, Surgical, Rail Spare Parts
Scale: small micro workshop, a few machines, small team.
Do NOT state years in business, certifications, output volume, client counts,
tolerances or MOQ unless provided.
```

### C. Master prompt (style)
```text
Design a modern, calm website for "SS Engineering Works", a small precision
parts manufacturer in Howrah, West Bengal, India (Electrical, Mechanical,
Surgical and Rail spare parts). Audience: B2B procurement buyers and vendors.

STYLE: modern SaaS with quiet industrial credibility. Airy, premium, editorial.
Lots of whitespace. Light theme. Soft rounded cards and a few subtle frosted
"glass" panels. Restrained motion. Fewer elements, not more.
Avoid: dated industrial catalogue look, dark factory hero, stock hardhat
imagery, heavy gradients, badge clutter, metric strips, ticker widgets.

COLORS: background #F7F9FC; surface #FFFFFF; ink #0B1730; muted #5C6B85;
primary navy #17326B; bright blue #2563EB (links/gradient only); accent amber
#F59E0B (primary CTA only). Borders rgba(11,23,48,0.08).
Pale 32px grid lines and very faint blue/amber radial blobs only.

TYPE: Sora headings, Inter body, JetBrains Mono only for part refs and GSTIN.
Clear, limited type scale; generous line-height.

COMPONENTS: sticky glass nav (SS monogram + name; Home, Products, About,
Contact; phone; amber "Get a quote"); soft glass cards; simple category pills;
clean spec table; one amber CTA band; floating WhatsApp button. 20px card
radius, soft shadows, subtle hover lift.
```

### D. Screen 1 — Home (desktop 1440px) — 4 sections only
```text
Sticky glass nav exactly: SS monogram + "SS Engineering Works" on the left;
links Home, Products, About, Contact; small phone number; amber "Get a quote"
button. Nothing else.

HERO: left-aligned, lots of empty space. Small eyebrow "Precision parts
manufacturer · Howrah, West Bengal". H1 "Precision components for electrical,
mechanical, surgical & rail applications" in 2-3 lines. One short supporting
line. Two actions: "Explore catalogue" (navy solid) and "Chat on WhatsApp"
(quiet outline/text). No pills, no badges, no trust chips, no statistic row.
Right side: ONE simple soft-glass visual — a single product placeholder card or
a minimal abstract technical illustration. No stacked "live cell" cards.

Then FOUR simple capability cards in one row: Electrical, Mechanical, Surgical,
Rail Spare Parts — icon, title, one short line, "View parts" link. No counts.

Then "Featured parts": FOUR simple cards — image placeholder, name, one short
line, "View" link. No chip stacks, no button rows.

Then ONE amber contact CTA band: "Have a drawing? Send it on WhatsApp" + short
line. Footer: three columns — company + address + GSTIN; quick links; contact.

Do NOT add any stat strip, process section, materials section, clients strip,
or live-production widgets.
```

### E. Screen 2 — Products listing
```text
Breadcrumb (Home / Products). Page title "Products" + one short subtitle line.
Sticky filter bar: category pills (All, Electrical, Mechanical, Surgical, Rail)
and a search input. Keep it light; no extra controls.
Grid of simple product cards (4 columns desktop, generous gaps): 4:3 image
placeholder, category as small plain text, product name, part ref in mono
(small), one short line, and a single "View details" link. No chip stacks, no
multiple buttons, no WhatsApp button on each card. Soft glass card, hover lift.
Add a calm empty-state line. Generous whitespace around the grid.
```

### F. Screen 3 — Product detail
```text
Two-column, airy. Left: one large product image placeholder (4:3, white card)
and a small thumbnail row. Right: breadcrumb, category (plain small text),
product title, part ref (mono), one short description paragraph (max 2 lines),
one primary CTA "Enquire on WhatsApp" (amber) and a quiet "Call" text link.

Below, a clean spec table with mono labels (Material, Size, Tolerance, Finish,
Standard, MOQ, Lead time) in soft glass rows — this is the ONE place detail is
allowed. Then a short "Applications" plain list (not chips). A one-line note
"Custom specifications available on request."

Bottom: "Related parts" — three simple product cards. Keep spacing generous.
```

### G. Screen 4 — About
```text
Hero: eyebrow "About us", headline "A micro workshop serving four industries
from Howrah", one short intro line.

Story: a two-column block — short 2-3 sentence paragraph + one workshop photo
placeholder.

Machines & setup: five simple tiles (lathe, milling, drill press, surface
grinder, welding — placeholder names), icon + name only. No metrics.

One short values row (three items: precision, materials, turnaround) — text
only, no icons in every item.

End with ONE amber CTA band. No clients strip, no statistics, no fake
certifications.
```

### H. Screen 5 — Contact
```text
Split layout with generous whitespace. Left: "Visit the workshop" — full
address (Vill-Sadatpur, PO-Bargachia, Dist-Howrah, West Bengal 711404), GSTIN
in mono, two phone numbers as plain tappable links, email, one short hours
line, and a simple map placeholder card.
Right: one glass card "Send your drawing on WhatsApp" — two short lines + one
amber WhatsApp button + a quiet "Prefer to call?" link. No form, no badge rows.
```

### I. Mobile
```text
Generate 390px variants: stacked nav with a clean hamburger sheet; single-column
cards; full-width amber CTAs; persistent WhatsApp button; same generous spacing
(do not compress into a dense list).
```

### J. Fixing drift (reply with this when Stitch over-fills)
```text
Remove ALL statistic/metric blocks, badges, pills, and ticker/live widgets.
Increase vertical spacing between sections to 140px and side padding.
Cut element count by 40%: keep only one headline, one short line, one action
per section. Do not add any numbers, years or certifications you were not given.
```

---

## 14. Content intake checklist (for CP0)

- [ ] Company display name + tagline confirmed
- [ ] Logo (if it appears) or keep monogram
- [ ] Full address + Google Maps place link
- [ ] GSTIN + any MSME/Udyam/ISO numbers
- [ ] Phone(s) corrected, WhatsApp number, real email
- [ ] Business hours
- [ ] 20 products: name, category, ref, 2–4 specs each, short description
- [ ] Machine list
- [ ] Photos (workshop, machines, parts) or approve placeholders
- [ ] Client names/logos (optional)

---

## 15. Decision log

- Astro + Tailwind over Next/plain HTML: static speed + easy product data.
- Cloudflare Pages for hosting/CDN: free, fast, repo auto-deploy.
- Skipped CMS + image upload for v1; phased CMS later with GitHub collab +
  Worker OAuth; media migration to Cloudflare Images/R2 only if it grows.
- Contact via tel/wa.me/mailto only; no form, no backend.
- Light theme with soft glass; navy + amber accent; modern SaaS-industrial look.
- Dedicated Contact page + slim contact CTA band on Home.
- Product cards + per-product detail pages generated from a data file.
- No analytics.
