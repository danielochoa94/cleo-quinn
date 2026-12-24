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

## Preview

Every push to `main` deploys to GitHub Pages at https://danielochoa94.github.io/cleo-quinn/.
Pages serves the site from a subfolder, so wrap internal paths in `link()` from `src/data/link.ts`.
Every page has a `noindex` tag in `src/layouts/Base.astro`. Remove it before a real launch.

Link previews use `src/assets/social-card.png`, or the page's own photo when it is wide enough.

## Bag and checkout

This is a design concept, so nothing is ordered or charged.
The bag is saved in the browser with `localStorage`.
`/checkout` has a placeholder where the payment provider's form goes, and it doesn't send or save what's typed.
Copy marked "Placeholder" on the product pages needs Hannah's real sizing, care, shipping, and returns details.
"Tell me when" links open a prefilled email.
