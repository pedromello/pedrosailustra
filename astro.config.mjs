import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// configure-pages supplies the correct origin and repository subpath in CI.
const site = process.env.SITE_URL;
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const languageTags = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr' };
const canonicalPaths = Object.keys(languageTags).map(locale => `${base}/${locale}/`);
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
  integrations: site ? [sitemap({
    filter: page => canonicalPaths.includes(new URL(page).pathname),
    serialize: item => ({
      ...item,
      links: [
        ...Object.entries(languageTags).map(([locale, lang]) => ({ lang, url: new URL(`${base}/${locale}/`, site).href })),
        { lang: 'pt', url: new URL(`${base}/pt/`, site).href },
        { lang: 'x-default', url: new URL(`${base}/`, site).href },
      ],
    }),
  })] : [],
  vite: {
    server: {
      allowedHosts: ['8511-2804-7f1-ebc2-3046-992-44c4-d4cc-8cc3.ngrok-free.app'],
    },
  },
});
