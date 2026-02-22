# AUREX Watches — Luxury E-Commerce Website

A complete, production-quality luxury watch e-commerce website built with HTML5, CSS3, and Vanilla JavaScript.

---

## 📁 Project Structure

```
New folder 257 web/
├── index.html       → Home page (Hero, Carousel, Story, Collections, Testimonials)
├── watches.html     → Watch catalog with filters & sorting
├── cart.html        → Shopping cart with promo codes
├── checkout.html    → 3-step checkout (Shipping → Payment → Review)
├── styles.css       → Complete luxury dark-gold theme
├── app.js           → All JS logic (cart, filters, modals, forms)
└── README.md        → This file
```

---

## 🚀 How to Run Locally

**Option 1 — Just open index.html:**
Double-click `index.html` — works directly in any modern browser (Chrome, Edge, Firefox).

**Option 2 — Local server (recommended for best experience):**
```bash
# If you have Python:
python -m http.server 8000
# Then open: http://localhost:8000

# If you have Node.js:
npx serve .
# Then open the URL shown
```

---

## 🛒 Features

| Feature | Details |
|---|---|
| Home Page | Full-screen hero, particle animation, featured carousel, brand story, collections grid, testimonials, newsletter |
| Watches Page | 12 products, filter by collection/movement/material/price, sort, grid/list view |
| Product Modal | Image gallery, specs, quantity selector, add to cart |
| Cart | Live update, quantity change, remove items, promo codes, tax calculation |
| Checkout | 3 steps: Shipping form, Payment (Card/UPI/COD), Review & Place Order |
| Success Screen | Order confirmation with number, estimated delivery |
| Persistence | Cart saved to `localStorage` — survives page refreshes |
| Responsive | Mobile, tablet, desktop breakpoints |

---

## 🎨 Promo Codes (for testing)

| Code | Discount |
|---|---|
| `AUREX10` | 10% off |
| `LUXURY15` | 15% off |
| `FIRST20` | 20% off |

---

## 🖼️ Adding Your Own Watch Images

In `app.js`, find the `PRODUCTS` array at the top (around line 10).  
Each product has an `images` array. Replace the Unsplash URLs with your image paths:

```js
images: [
  'images/watch-1-front.jpg',   // Main image
  'images/watch-1-side.jpg',    // Thumbnail 2
  'images/watch-1-detail.jpg'   // Thumbnail 3
],
```

Place your images in an `images/` folder next to the HTML files.

---

## 🔮 Future Improvements

1. **Authentication** — User accounts, login/register, order history
2. **Real Backend** — Node.js/Express or Firebase for persistent orders
3. **Real Payments** — Stripe or Razorpay integration
4. **Search** — Full-text product search with highlighting
5. **Wishlist** — Save watches for later
6. **Reviews** — Customer review system with ratings
7. **Admin Panel** — Product management, order tracking
8. **SEO** — Dynamic meta tags, structured data (JSON-LD)
9. **PWA** — Offline support, installable app
10. **Animations** — Three.js 3D watch viewer on product page
