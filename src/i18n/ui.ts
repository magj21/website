import { DEFAULT_LOCALE, type Locale } from '../consts';

/**
 * Translation dictionaries. Every locale should provide the same keys; missing
 * keys fall back to the default locale (see `useTranslations`).
 *
 * Keep keys flat and namespaced with dots (e.g. `nav.home`) for readability.
 */
export const ui = {
  en: {
    'site.title': 'Acme — Starter',
    'site.description':
      'A fast, SEO-optimized, multilingual starter built with Astro and deployed to Cloudflare Workers.',
    'skip.link': 'Skip to content',
    'nav.home': 'Home',
    'nav.about': 'About',
    'lang.label': 'Language',
    'home.title': 'Home',
    'home.heading': 'Ship a fast, multilingual site',
    'home.subheading':
      'An Astro starter wired for heavy SEO and edge delivery on Cloudflare Workers.',
    'home.cta': 'Read more',
    'about.title': 'About',
    'about.heading': 'About this starter',
    'about.body':
      'Static-rendered pages, namespaced language routes, canonical and hreflang tags, structured data, and an automatic sitemap — ready to deploy.',
    'footer.rights': 'All rights reserved.',
    'notfound.title': 'Page not found',
    'notfound.heading': "We couldn't find that page",
    'notfound.body': 'The page you are looking for may have moved or no longer exists.',
    'notfound.home': 'Go to the homepage',
  },
  es: {
    'site.title': 'Acme — Plantilla',
    'site.description':
      'Una plantilla rápida, optimizada para SEO y multilingüe creada con Astro y desplegada en Cloudflare Workers.',
    'skip.link': 'Saltar al contenido',
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'lang.label': 'Idioma',
    'home.title': 'Inicio',
    'home.heading': 'Publica un sitio rápido y multilingüe',
    'home.subheading':
      'Una plantilla de Astro preparada para SEO avanzado y entrega en el edge con Cloudflare Workers.',
    'home.cta': 'Leer más',
    'about.title': 'Acerca de',
    'about.heading': 'Acerca de esta plantilla',
    'about.body':
      'Páginas estáticas, rutas de idioma con espacio de nombres, etiquetas canonical y hreflang, datos estructurados y un sitemap automático — lista para desplegar.',
    'footer.rights': 'Todos los derechos reservados.',
    'notfound.title': 'Página no encontrada',
    'notfound.heading': 'No pudimos encontrar esa página',
    'notfound.body': 'Es posible que la página que buscas se haya movido o ya no exista.',
    'notfound.home': 'Ir a la página de inicio',
  },
  fr: {
    'site.title': 'Acme — Modèle',
    'site.description':
      'Un modèle rapide, optimisé pour le SEO et multilingue construit avec Astro et déployé sur Cloudflare Workers.',
    'skip.link': 'Aller au contenu',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'lang.label': 'Langue',
    'home.title': 'Accueil',
    'home.heading': 'Lancez un site rapide et multilingue',
    'home.subheading':
      'Un modèle Astro prêt pour un SEO poussé et une diffusion en périphérie avec Cloudflare Workers.',
    'home.cta': 'En savoir plus',
    'about.title': 'À propos',
    'about.heading': 'À propos de ce modèle',
    'about.body':
      'Pages rendues statiquement, routes de langue avec espace de noms, balises canonical et hreflang, données structurées et sitemap automatique — prêt à déployer.',
    'footer.rights': 'Tous droits réservés.',
    'notfound.title': 'Page introuvable',
    'notfound.heading': 'Nous n’avons pas trouvé cette page',
    'notfound.body': 'La page que vous recherchez a peut-être été déplacée ou n’existe plus.',
    'notfound.home': 'Aller à la page d’accueil',
  },
} as const satisfies Record<Locale, Record<string, string>>;

/** Keys available for translation (derived from the default locale). */
export type UIKey = keyof (typeof ui)[typeof DEFAULT_LOCALE];
