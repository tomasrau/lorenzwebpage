/**
 * Idiomas y rutas del sitio (ROADMAP E2 · R-05, A-43).
 *
 * `routes` es la única fuente de las URL por idioma: la usan el layout (canonical y hreflang),
 * el selector de idioma y el endpoint de sitemap.xml. Una página nueva se agrega acá primero.
 */

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

/** Nombre de cada idioma en su propia lengua (selector de idioma): no se traduce. */
export const localeNames: Record<Locale, string> = { es: 'Español', en: 'English' };

/** Valor de og:locale por idioma. */
export const ogLocales: Record<Locale, string> = { es: 'es_AR', en: 'en_US' };

/** URL de una página en cada idioma, sin BASE_URL. */
export type PagePaths = Record<Locale, string>;

export const routes = {
  home: { es: '/', en: '/en/' },
  services: { es: '/servicios/', en: '/en/services/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' }
} as const satisfies Record<string, PagePaths>;

export type RouteKey = keyof typeof routes;

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}

export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** Antepone BASE_URL a una ruta del sitio. */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}

/** Ruta relativa al sitio (respeta BASE_URL) de una página en un idioma. */
export function localizedPath(key: RouteKey, locale: Locale): string {
  return withBase(routes[key][locale]);
}

/**
 * URL de la página de un servicio en cada idioma (REDESIGN §3.1): /servicios/<slug>/ y
 * /en/services/<enSlug>/. Los slugs se definen en la entrada en español de la colección.
 */
export function servicePaths(slug: string, enSlug: string): PagePaths {
  return { es: `${routes.services.es}${slug}/`, en: `${routes.services.en}${enSlug}/` };
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
