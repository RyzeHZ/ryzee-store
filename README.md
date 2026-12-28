# RYZEE Store

A responsive, static storefront starter for RYZEE.

## Run locally
Open `index.html` in a browser, or run a local server from this folder:
- `python3 -m http.server 3000`
- Visit `http://localhost:3000`

## Deploy to Vercel (no build command needed)
1. Create a GitHub account if you don't already have one.
2. Create a new GitHub repository named `ryzee-store`.
3. Upload `index.html`, `style.css`, and `script.js` to the repository root.
4. Sign in at https://vercel.com and choose **Add New → Project**.
5. Import the `ryzee-store` GitHub repository.
6. Leave Framework Preset as **Other**. Leave Build Command and Output Directory blank (or use `.` as the output directory if prompted).
7. Select **Deploy**. Vercel will give you a public `*.vercel.app` URL.

## Before taking real orders
This is a front-end demo. The cart works in the browser and persists with local storage, but checkout, payments, inventory, customer accounts, order emails, and newsletter storage are not connected. Connect a payment/order backend (for example, a supported payment provider and server-side order handling) before accepting payments. Replace sample products, prices, photos, contact email, and store policies with your real information.

## Edit products
Update the `products` array near the top of `script.js`. Each product has `id`, `name`, `category`, `price` (Indonesian rupiah number), `tag`, and `image`.
