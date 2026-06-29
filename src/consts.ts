/**
 * Site-wide configuration.
 *
 * These values feed the SEO metadata (Open Graph, Twitter cards, JSON-LD),
 * the sitemap and the i18n routing. Update them for your project.
 */

export const SITE = {
  /** Production origin — also used as `site` in astro.config.mjs. No trailing slash. */
  url: 'https://example.com',
  /** Brand / organization name. */
  name: 'Acme',
  /** Default Open Graph image (absolute path under /public). 1200×630 recommended. */
  ogImage: '/og-default.png',
  /** Twitter / X handle (with @) for `twitter:site`, or '' to omit. */
  twitter: '@acme',
  /** UI theme color for the browser chrome. */
  themeColor: '#0b0b0f',
} as const;

/**
 * Supported locales. The first entry is the default.
 * The order here drives the language switcher and hreflang output.
 */
export const LOCALES = ['en', 'es', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = LOCALES[0];

/** Human-readable label per locale (shown in the language picker). */
export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

/**
 * BCP-47 codes for `<html lang>` / `og:locale`. Keep in sync with LOCALES.
 * Using region-qualified codes improves social previews and search targeting.
 */
export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
};
