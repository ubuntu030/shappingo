# Shappingo — Amazon-Inspired E-Commerce Portfolio Showcase

**Shappingo** is a pure-frontend, bilingual (`繁體中文` / `English`), multi-currency (`NT$ TWD` / `$ USD`) retail e-commerce platform built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + Zustand**. Designed specifically as a high-trust freelance portfolio showcase, it preserves Amazon's classic retail information architecture while modernizing visual polish, spacing, and UX ergonomics via the `ui-ux-pro-max` design system.

## Key Features
- **Signature Retail Navigation & Smart Scoped Search**: Slate Navy (`#0F172A`) top bar with category-scoped search dropdown, live instant product previews, recent search history, trending tags, delivery city modal, and a responsive slide-over Category Drawer.
- **Bilingual & Multi-Currency Engine**: One-click switch between `繁體中文 (zh-TW)` / `English (en-US)` and `NT$ TWD` / `$ USD` across all UI chrome, 24 curated products, technical specs, and customer reviews.
- **6 Complete Buyer Pages (Zero Dead Links)**:
  1. **Home (`/`)**: Auto-rotating Hero Banner carousel, 4 overlapping Amazon-style Quad-Cards, live countdown Lightning Deals, Best Sellers grid, and Recently Viewed strip.
  2. **Catalog & Faceted Filters (`/products`)**: Multi-facet left sidebar (Department, Prime Free Shipping, Lightning Deals, Star Rating, Custom Price Range, Brands), URL-synced sorting, Grid/List toggle, and simulated Skeleton Loading states.
  3. **Product Detail & Buy Box (`/product/:id`)**: Multi-image gallery with click-to-zoom lightbox, color/option variant selectors with dynamic pricing, sticky Buy Box, technical specs table, clickable 5-to-1 star rating breakdown, and live interactive Review submission.
  4. **Shopping Cart (`/cart`)**: Per-item checkout checkboxes, Select All, free-shipping threshold progress bar, quantity steppers, **Save for Later**, and Promo Code validation (`SHAPPINGO10`, `VIP20`, `FREESHIP`).
  5. **3-Step Checkout (`/checkout`)**: Saved/new shipping address form, delivery speed selection, simulated card/mobile/COD payment with 1-click test card fill, and persistent order confirmation.
  6. **Orders & Wishlist Hub (`/orders`)**: Pre-seeded demo order + newly created orders with 4-step delivery progress tracking, "Buy it again" quick-add, and Wishlist management.
- **Portfolio Showcase Helper**: Collapsible floating guide widget (`PortfolioHelper`) allowing clients or reviewers to jump between pages, toggle VIP Prime status, apply demo promo codes, or reset LocalStorage state in one click.

## Tech Stack
- **Framework**: React 19 + TypeScript (`strict: true`) + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + `ui-ux-pro-max` Design System (`design-system/shappingo/MASTER.md`)
- **State & Persistence**: Zustand (`persist` middleware to `localStorage`)
- **Routing**: React Router v7
- **Icons**: Lucide React

## Local Development

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
```
