# The Crafty Cookie — website design concept

**Live concept:** https://erhou11.github.io/crafty-cookie-concept/

An **unofficial, speculative website concept** for The Crafty Cookie, a home bakery at
435 Riviera Road, Mount Nebo, West Virginia 26679. It is not affiliated with, endorsed by,
or connected to the bakery.

## What this is

- A static, single-page, mobile-first design prototype (hand-written HTML, CSS and JS —
  no frameworks, no build step, no trackers, no forms, no cookies).
- Every ordering button links to the real listing on Bakesy:
  https://bakesy.shop/b/the-crafty-cookie
- Menu items, prices, policies, reviews and photographs come from the bakery's public
  Bakesy shop and public directory listings (details checked 30 December 2026).
- Product and gallery photos are hot-linked from the bakery's own Bakesy uploads and
  saved locally for the prototype. **They belong to The Crafty Cookie and would need the
  owner's permission for any commercial launch.**

## Sections

1. Hero — brand, rating (245 Bakesy ratings), WV Living Best of WV 2025 regional award
2. The baker — about Jennifer and the shop
3. The menu — 17 real Bakesy items with filter chips (Cakes / Cupcakes / Cookies & Pops /
   Rolls & Treats / Gluten-Free), each linking to its Bakesy product page
4. How ordering works — deposit, balance, pickup and policy notes from the Bakesy listing
5. Album — 12 photos from the Bakesy gallery with a keyboard-accessible lightbox
6. Kind words — verified Bakesy review quotes (245 ratings)
7. Visit — address, phone/SMS, social links, directions
8. Footer — disclaimer and credits

## Run locally

```text
python3 -m http.server 8080
# open http://localhost:8080/
```

## Files

- `index.html` — the page
- `assets/css/styles.css` — design system and responsive layout
- `assets/js/main.js` — mobile nav, menu filter, lightbox, scroll reveal
- `assets/fonts/` — self-hosted Fraunces, Karla and Caveat (SIL Open Font License)
- `assets/img/` — optimised WebP photos from the bakery's public Bakesy listing
- `assets/favicon.svg` — a small cookie mark drawn for this concept

Unofficial design concept. Not affiliated with The Crafty Cookie.
