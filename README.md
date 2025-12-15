# ShopEasy — Expanded Demo E-commerce

This expanded project includes:
- Multi-page frontend: `index.html`, `products.html`, `product.html`, `cart.html`, `checkout.html`
- `style.css` — responsive, accessible UI
- `script.js` — product rendering, sorting, filtering, pagination, cart (localStorage), checkout flow
- `api.js` — client-side API wrapper (mock for demo)
- `server.js` — minimal Express backend template with `/api/products` and `/api/checkout`
- `package.json` — Node metadata

How to use:
1. Static demo (no server): open any `.html` file in browser. The demo uses `api.js` to supply product data.
2. Run as server:
   - Move files into `public/` folder and `assets/` accordingly.
   - `npm install`
   - `node server.js`
   - Open `http://localhost:3000/index.html`

This is a learning template — replace the in-memory dataset with a DB and implement real payment processing for production.
