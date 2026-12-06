# Petalicious – Handmade Velvet Bags & Floral Gifts

Frontend-only e-commerce demo built with **Next.js (App Router)**, **JavaScript**, **Tailwind CSS 3** and **Lucide React**.
No backend, no database, no real payments (card form is demo-only and nothing is stored).

## Pages
`/` Home · `/shop` · `/products/[slug]` · `/customize` · `/cart` · `/checkout` · `/payment` · `/order-success` · `/about` · `/contact`

## Setup
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```
Requires Node.js 18.18+ (Node 20+ recommended).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Framework preset is detected as Next.js; keep defaults and click **Deploy**.
No environment variables are needed.

## Project notes
- Product data: `data/products.js`, categories: `data/categories.js`, all image URLs: `data/images.js`.
- Cart/wishlist state lives in `context/CartContext.js` and persists in `localStorage`.
- Your own photos are local files in `public/images/`. Categories without your photos yet (resin, keychains, teddy bears, flower pots, jewelry, gajras, diaries) use Unsplash stock photos defined in `data/images.js`; if one fails to load, a branded placeholder shows instead. Replace them with your own photos whenever ready.
- Logo files: `public/images/logo/` (navbar = wordmark, footer = full logo). Favicon: `app/icon.png`.
- **Pricing:** edit `data/pricing.js` only. Base bag = PKR 2,000 (confirmed). Colour, embellishment and design charges marked `confirmed: false` are temporary placeholders and show as estimates (*) until you set them to `confirmed: true`.
- Delivery: PKR 200, free above PKR 5,000 (`lib/utils.js`).
- Contact details, testimonials and order references are sample data.
