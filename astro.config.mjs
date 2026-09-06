import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// configure-pages supplies the correct origin and repository subpath in CI.
const site = process.env.SITE_URL;
export default defineConfig({
  output: 'static',
  site,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
});
