# Cleo Quinn

A redesign of [cleoquinn.com](https://www.cleoquinn.com/), built as a static site with [Astro](https://astro.build).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run check    # type-checks the templates
```

## Edit it

- Products, prices, copy, and store links live in `src/data/catalog.ts`.
- Move an item from `upcoming` to `products` when it goes on sale, and it gets its own page.
- Colors and type live at the top of `src/styles/global.css`.

## Checkout

Buy buttons link to the matching product on the current Squarespace store.
If this site replaces cleoquinn.com, those links break, so point `STORE` in the catalog at the store's new address first.
"Tell me when" links open a prefilled email.
