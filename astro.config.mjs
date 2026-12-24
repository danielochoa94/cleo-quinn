import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from a subfolder, so its workflow sets both variables.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://www.cleoquinn.com',
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
