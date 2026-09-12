import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// configure-pages supplies the correct origin and repository subpath in CI.
const site = process.env.SITE_URL;
export default defineConfig({
  output: 'static',
  site,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'es', 'fr'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: site ? [sitemap()] : [],
  vite: {
    server: {
      allowedHosts: ['8511-2804-7f1-ebc2-3046-992-44c4-d4cc-8cc3.ngrok-free.app'],
    },
  },
});
