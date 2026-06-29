// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { SITE, LOCALES, DEFAULT_LOCALE } from './src/consts';

// https://astro.build/config
export default defineConfig({
  // `site` is required for canonical URLs, hreflang alternates and the sitemap.
  // Change this to your production domain before deploying.
  site: SITE.url,

  // Pre-render every page to static HTML — best possible SEO and TTFB, served
  // from Cloudflare's edge via Workers Static Assets. To add on-demand
  // rendering later, install `@astrojs/cloudflare`, set `adapter` + per-route
  // `export const prerender = false`, and add `main` to wrangler.jsonc.
  output: 'static',

  // Directory-style output (`/en/about/index.html`) keeps URLs clean. Cloudflare
  // `html_handling: "auto-trailing-slash"` normalizes the trailing slash.
  build: { format: 'directory' },
  trailingSlash: 'ignore',

  integrations: [
    sitemap({
      // Emit <xhtml:link rel="alternate" hreflang> entries for each locale so
      // search engines understand the translations of every page.
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALES.map((l) => [l, l])),
      },
    }),
  ],
});
