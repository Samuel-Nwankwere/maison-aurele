# Maison Aurèle — Luxury E-commerce Concept

A concept storefront for a fictional luxury maison, built as a frontend portfolio project.

**Stack:** React 18 · Vite · Tailwind CSS v4 · React Router · lucide-react

## Features
- Bright, editorial design (Playfair Display + Manrope) that adapts from phone to wide desktop
- **Search**: overlay with live results, keyword highlighting and keyboard navigation (`/` or `Ctrl/⌘ + K` to open, ↑ ↓ to move, Enter to open, Esc to close), plus search, category filters and sorting on `/shop`, all kept in the URL
- **Cart**: slide-in bag drawer, quantity controls, free-shipping progress bar, toast notifications, saved to localStorage
- **Checkout**: contact, shipping and payment form (demo only), delivery options, tax estimate, order confirmation
- Wishlist, product detail pages, related products
- Home sections: hero, perks, shop by category, featured products with tabs, editorial banner, best-sellers carousel, brand story, testimonials, lookbook gallery, journal, newsletter

## Run locally
```bash
npm install
npm run dev
```

## Structure
```
src/
  components/   Navbar, SearchOverlay, CartDrawer, ProductCard, Toast, Footer…
  sections/     Hero + home page sections
  pages/        Home, Shop, ProductPage, Checkout, NotFound
  context/      StoreContext (cart, wishlist, UI state)
  data/         Dummy products + search helper
```

Photography from [Unsplash](https://unsplash.com). All products, prices and reviews are fictional dummy data.
# maison-aurele
