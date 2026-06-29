# website

A blank, production-ready **[Astro](https://astro.build/) starter** optimized for
**SEO** and **multilingual** content, built to deploy to **[Cloudflare Workers](https://developers.cloudflare.com/workers/)**
via [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/).

Pages are pre-rendered to static HTML and served from Cloudflare's edge — the
fastest, most search-friendly setup — while staying ready to opt into on-demand
(SSR) rendering per route when you need it.

## Features

- ⚡️ **Static-first** — every page is pre-rendered for the best TTFB and crawlability.
- 🌍 **Namespaced i18n routing** — clean per-language URLs: `/en/`, `/es/`, `/fr/`.
- 🔎 **Heavy SEO** out of the box:
  - Canonical URLs
  - `hreflang` alternates + `x-default`
  - Open Graph + Twitter/X cards (with a generated 1200×630 image)
  - JSON-LD structured data (`WebSite` + `Organization`)
  - Automatic i18n **sitemap** (`@astrojs/sitemap`)
  - Dynamic `robots.txt`
  - Sensible `robots` directives and `max-image-preview:large`
- ☁️ **Cloudflare Workers** deploy via `wrangler.jsonc` (Static Assets), with edge
  `_redirects` and security/cache `_headers`.
- ♿️ Accessible skip link, focus styles, reduced-motion and dark-mode support.
- 🧰 TypeScript (strict) + `astro check`.

## Tech stack

| Tool | Version |
| --- | --- |
| Astro | `^7` |
| @astrojs/sitemap | `^3.7` |
| Wrangler | `^4` |
| TypeScript | `^6` |
| Node | `>= 20.3` (see `.nvmrc`) |

## Project structure

```
.
├── astro.config.mjs        # site URL, static output, sitemap (i18n)
├── wrangler.jsonc          # Cloudflare Workers Static Assets config
├── public/
│   ├── _headers            # security + cache-control headers (edge)
│   ├── _redirects          # `/` → default locale (301)
│   ├── favicon.svg
│   └── og-default.png      # default social share image (1200×630)
└── src/
    ├── consts.ts           # SITE config, LOCALES, labels
    ├── i18n/
    │   ├── ui.ts           # translation dictionaries (one per locale)
    │   └── utils.ts        # locale + path helpers, useTranslations()
    ├── components/
    │   ├── BaseHead.astro  # all SEO <head> metadata
    │   ├── Header.astro
    │   ├── Footer.astro
    │   └── LanguagePicker.astro
    ├── layouts/
    │   └── BaseLayout.astro
    ├── styles/global.css
    └── pages/
        ├── [lang]/index.astro   # /en/, /es/, /fr/
        ├── [lang]/about.astro   # /en/about/, ...
        ├── 404.astro            # served by Cloudflare for unmatched routes
        └── robots.txt.ts        # dynamic robots.txt
```

## Getting started

```bash
npm install
npm run dev          # http://localhost:4321
```

Other scripts:

```bash
npm run build        # type-aware build to ./dist
npm run check        # astro check (types/diagnostics)
npm run preview      # build, then serve with Wrangler (Workers runtime)
npm run deploy       # build, then `wrangler deploy`
```

## Configuration

1. **Site URL** — set your production origin in **`src/consts.ts`** (`SITE.url`).
   It is consumed by `astro.config.mjs` for canonical URLs, hreflang and the
   sitemap, so it must be correct before deploying.
2. **Brand / social** — update `SITE.name`, `SITE.twitter`, `SITE.themeColor`,
   and replace `public/og-default.png` and `public/favicon.svg`.
3. **Worker name** — `name` in **`wrangler.jsonc`** must match your Cloudflare
   Worker (this repo uses `website`).

### Add a language

1. Add the code to `LOCALES` in `src/consts.ts`, plus its `LOCALE_LABELS` and
   `OG_LOCALES` entries.
2. Add a matching dictionary to `ui` in `src/i18n/ui.ts`.

That's it — routes, the language picker, hreflang and the sitemap update
automatically. (If you change the default locale, also update the target in
`public/_redirects`.)

### Add a page

Create `src/pages/[lang]/<name>.astro` with:

```astro
---
import type { GetStaticPaths } from 'astro';
import { LOCALES, type Locale } from '../../consts';
import { useTranslations } from '../../i18n/utils';
import BaseLayout from '../../layouts/BaseLayout.astro';

export const getStaticPaths = (() =>
  LOCALES.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

const lang = Astro.params.lang as Locale;
const t = useTranslations(lang);
---
<BaseLayout locale={lang} title={t('...')} description={t('...')}>
  <!-- content -->
</BaseLayout>
```

## Deploy to Cloudflare Workers

This repo deploys as a **static site on Workers** (no server code required).

### Option A — Git integration (Workers Builds)

If the repo is connected to a Worker in the Cloudflare dashboard, every push to
the production branch builds and deploys automatically:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Output:** `dist/` (declared in `wrangler.jsonc` → `assets.directory`)

`public/_redirects` and `public/_headers` are copied into `dist/` and applied at
the edge automatically.

### Option B — Manual

```bash
npm run deploy        # astro build && wrangler deploy
```

(Authenticate first with `npx wrangler login`.)

## Enabling SSR / on-demand rendering (optional)

The starter is static, but you can render specific routes on the Workers runtime:

1. `npm i @astrojs/cloudflare`
2. In `astro.config.mjs`, import the adapter and add `adapter: cloudflare()`.
3. Add `export const prerender = false` to any route that needs SSR.
4. Uncomment the `main` / `compatibility_flags` / `assets.binding` lines in
   `wrangler.jsonc`.

This is also the path for Accept-Language–based locale detection at the root
(replacing the static `/ → /en/` redirect with a Worker that reads the header).

## License

[MIT](./LICENSE) — update the copyright holder for your project.
