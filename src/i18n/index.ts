import es, { type Dictionary } from './es';
import en from './en';
import { toLocale, type Locale } from './config';

export * from './config';
export { site } from './site';

const dictionaries: Record<Locale, Dictionary> = { es, en };

/**
 * Idioma y diccionario de la página actual. Se llama con `Astro` desde cualquier componente:
 * el idioma sale de la URL (`Astro.currentLocale`), así que no hace falta pasarlo por props.
 */
export function useI18n(astro: { currentLocale?: string }): { locale: Locale; t: Dictionary } {
  const locale = toLocale(astro.currentLocale);
  return { locale, t: dictionaries[locale] };
}
