# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server (localhost:4321)
npm run build     # Build static site to dist/
npm run preview   # Preview production build
```

## Tech Stack

- **Astro 5** — static site generator with file-based routing
- **Tailwind CSS 4** — via `@tailwindcss/vite` plugin (no `tailwind.config.js`; configuration is in CSS or `astro.config.mjs`)
- **Vanilla JS** — no React/Vue/Svelte; interactivity is plain JavaScript in `<script>` tags or `/src/scripts/`

## Architecture

**Pages** (`/src/pages/`) are composed entirely from section components:
- `index.astro` — main invoicing product landing
- `firma-electronica.astro` — electronic signature product
- `gracias-firma.astro` — thank-you page sent by WhatsApp when a signature is approved (`noindex`, not linked from anywhere, excluded from the sitemap in `astro.config.mjs`)
- `arriendos.astro` — landing for landlords (recurring invoices for rent), indexed, linked only from the footer
- `terminos.astro`, `privacidad.astro` — legal pages (footer links), built with `legal/LegalPage.astro`; company data (razón social, RUC, address, update date) in `src/lib/legal.js`

**Components** (`/src/components/`) are single-responsibility section components (Hero, Prices, FAQ, CTA, etc.) — one per section — grouped in folders:
- `layout/` — Header, Footer, BackToTop (used by `Layout.astro`)
- `ui/` — shared building blocks; reuse them instead of copying Tailwind classes:
  - `Button` — pill CTA link (`variant` primary/solid/glass/light, `tone` sky/indigo, `size`, `icon`, `shimmer`, `external`)
  - `SectionHeading` — centered eyebrow + H2 + subtitle (`tone` sky/indigo/dark, `size`; slots: title, `icon`, `subtitle`)
  - `HeroBackdrop` + `HeroBadge` — hero background (gradient, orbs, grid, particles, bottom fade) and pulsing-dot badge
  - `CtaCard` — blue closing CTA card · `RecurringInvoiceCard` — recurring-invoice example · `LiveDate` — month/year text recalculated in the browser · `WhatsappIcon`
- `home/` — main invoicing page sections (unprefixed)
- `firma/` — electronic signature sections (`Signature*`)
- `gracias-firma/` — thank-you page sections (`Thanks*`)
- `arriendos/` — rental landing sections (`Rent*`)

Components are one level deeper than `src/`, so they import from `../../lib/`, `../../assets/`, etc.

**Data and links** — invoicing prices live only in `src/data/pricing.js` (read through `src/lib/pricing.js`); electronic-signature prices are different and live only in `src/data/sign-prices.js` (`signaturePlans`, `signatureFrom`). FAQs for home and firma are in `src/data/faqs.js`. WhatsApp number, phone, email, app and register URLs come from `src/lib/links.js` (`whatsappUrl(text)`, `registerUrl(utmSource)`, `contact`, `appUrl`); never hardcode them in components. Page-specific links/copy live in `src/lib/<page>.js` (`thanks.js`, `arriendos.js`).

**Layout** (`/src/layouts/Layout.astro`) wraps all pages; it injects Header, Footer, global meta tags (Open Graph, Twitter Card), and Spanish `lang="es"`. Pages pass `title` and `description` props (plus optional `ogTitle`, `ogDescription`, `ogImage`, `ogUrl`, `noindex`); extra `<head>` content goes in the `head` slot (e.g. `<JsonLd slot="head" data={faqPageJsonLd(faqs)} />`). JSON-LD builders live in `src/lib/seo.js`; the `schema` prop picks the page schema: `"software"` (default, invoicing app + prices), `"signature"` (signature Product + prices) or `"none"`. Page content is wrapped in `<main>`.

**Scroll animations** — elements get `.reveal`, `.reveal-up`, `.reveal-left`, `.reveal-right`, or `.reveal-scale` CSS classes. `/src/scripts/scroll-reveal.js` uses IntersectionObserver to trigger them. Use `.reveal-delay-1` through `.reveal-delay-7` for staggered timing.

**Styling** — utility classes from Tailwind are used directly in `.astro` files. Global base styles and animation classes live in `/src/styles/global.css`.

**Assets** (`/src/assets/`) are imported in components with `import img from '../../assets/example.png'` and passed to `<Image>` from `astro:assets` for optimization.

## Key Details

- The site is entirely in **Spanish**.
- External app link: `app.facec.ec`
- No backend — all contact/WhatsApp links are external URLs.
- Build output is in `dist/` (static HTML/CSS/JS).
- Security headers are set in `vercel.json`.
