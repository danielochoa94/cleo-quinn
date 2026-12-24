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

- Products, prices, and copy live in `src/data/catalog.ts`.
- Move an item from `upcoming` to `products` when it goes on sale, and it gets its own page.
- Colors and type live at the top of `src/styles/global.css`.

## Bag and checkout

This is a design concept, so nothing is ordered or charged.
The bag is saved in the browser with `localStorage`.
`/checkout` has a placeholder where the payment provider's form goes, and it doesn't send or save what's typed.
Copy marked "Placeholder" on the product pages needs Hannah's real sizing, care, shipping, and returns details.
"Tell me when" links open a prefilled email.
