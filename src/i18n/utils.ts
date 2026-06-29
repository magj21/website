import { DEFAULT_LOCALE, LOCALES, type Locale } from '../consts';
import { ui, type UIKey } from './ui';

/** Type guard: is `value` one of the supported locales? */
export function isLocale(value: string | undefined): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/** Read the active locale from a URL's first path segment. */
export function getLocaleFromUrl(url: URL): Locale {
  const [, segment] = url.pathname.split('/');
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
}

/**
 * Returns a translation function `t(key)` for the given locale, falling back to
 * the default locale when a key is missing.
 */
export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    return ui[locale][key] ?? ui[DEFAULT_LOCALE][key];
  };
}

/**
 * The route portion of a URL with the locale prefix removed, normalized without
 * leading/trailing slashes. `/en/about/` -> `about`, `/fr/` -> ``.
 */
export function getRouteFromUrl(url: URL): string {
  const segments = url.pathname.split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return segments.join('/');
}

/**
 * Build a root-relative, directory-style path for a locale + route.
 * `('es', 'about')` -> `/es/about/`, `('en')` -> `/en/`.
 */
export function localizePath(locale: Locale, route = ''): string {
  const clean = route.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

/**
 * Absolute alternate URLs for the current page in every locale — the data
 * behind `<link rel="alternate" hreflang>` tags.
 */
export function getAlternateLinks(url: URL, site: URL | undefined) {
  const route = getRouteFromUrl(url);
  return LOCALES.map((locale) => ({
    locale,
    href: new URL(localizePath(locale, route), site).href,
  }));
}
