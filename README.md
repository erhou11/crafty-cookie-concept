# The Crafty Cookie — website concept v2 ("The Number Cake")

**Live concept:** https://erhou11.github.io/crafty-cookie-concept/

An **unofficial, speculative website concept** for The Crafty Cookie, a home bakery at
435 Riviera Road, Mount Nebo, West Virginia 26679. Not affiliated with, endorsed by, or
connected to the bakery.

## The idea in one sentence

The homepage opens on a giant **245** — a number cookie cake built from photographs of
Jennifer's real bakes, a nod to the custom Number / Letter Cookie Cakes on her menu —
and the rest of the site is laid out like her Bakesy order pad and pickup-shed price board.

## What this is

- A static, single-page, mobile-first design prototype: hand-written HTML, CSS and JS.
  No frameworks, no build step, no trackers, no forms, no cookies, no third-party requests.
- Every ordering button goes to the matching real listing on Bakesy:
  https://bakesy.shop/b/the-crafty-cookie — and each of the 17 menu lines links straight to
  its own Bakesy product page.
- The real logo, product photos, prices, policies and review quotes come from the bakery's
  public Bakesy shop and gallery (checked 30 December 2026). Sources per image are listed in
  `CREDITS.md` and in the submission's `notes.md`.

## Sections

1. **Hero** — pink poster; the 245 number cake made of real photos; real logo in the header;
   "Too pretty to eat? Nice try." (a line reviewers keep writing); layaway starburst.
2. **The baker** — Jennifer's own words, the 2022 WV sole proprietorship, the shed, WV Living award.
3. **The order pad** — 17 real Bakesy items as ticket rows (filterable), each opening its own
   Bakesy product page.
4. **How it works** — deposit, balance, pickup and policy notes from the Bakesy listing, plus
   the FAQ and cookie-pricing text quoted verbatim.
5. **The album** — 14-photo mosaic from the shop's Bakesy gallery with a keyboard lightbox.
6. **Word on the street** — verified Bakesy review quotes (245 ratings).
7. **Visit** — address, phone/SMS, directions, social links.
8. **Footer** — disclaimer, credits, no-tracking note.

## Run locally

python3 -m http.server 8080   (then open http://localhost:8080/)

## Files

- `index.html` — the page
- `assets/css/styles.css` — design system and responsive layout
- `assets/js/main.js` — mobile nav, menu filter, lightbox, scroll reveal
- `assets/fonts/` — self-hosted Anton, Space Grotesk and Space Mono (SIL Open Font License)
- `assets/img/` — optimised WebP/PNG crops from the bakery's public Bakesy shop
- `CREDITS.md` — source URL of every photo and the logo
- `assets/favicon.png`, `assets/apple-touch-icon.png` — built from the real logo

Unofficial design concept. Not affiliated with The Crafty Cookie.
