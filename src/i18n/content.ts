import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { defaultLocale, servicePaths, withBase, type Locale, type PagePaths } from './config';
import { markUntranslated } from './untranslated';

export type LocalizedEntry<C extends CollectionKey> = CollectionEntry<C>['data'] & { slug: string };

/**
 * Ítems de una colección en un idioma, ordenados por `order`.
 * El español define qué ítems existen; para cada uno se usa la versión en el idioma pedido si
 * existe y, si no, el español marcado como pendiente de traducción.
 */
export async function getLocalizedEntries<C extends CollectionKey>(
  collection: C,
  locale: Locale
): Promise<LocalizedEntry<C>[]> {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  const byId = new Map(entries.map((entry) => [entry.id, entry]));

  return entries
    .filter((entry) => entry.id.startsWith(`${defaultLocale}/`))
    .map((source) => {
      const slug = source.id.slice(defaultLocale.length + 1);
      if (locale === defaultLocale) return { ...source.data, slug };
      const translated = byId.get(`${locale}/${slug}`);
      return translated ? { ...translated.data, slug } : { ...markUntranslated(source.data), slug };
    })
    .sort((a, b) => a.order - b.order);
}

export type ServiceEntry = LocalizedEntry<'services'> & {
  /** URL de la página del servicio en cada idioma, sin BASE_URL. */
  paths: PagePaths;
  /** URL de la página del servicio en el idioma pedido, con BASE_URL. */
  href: string;
};

/**
 * Líneas de servicio en un idioma, con las URL de su página (REDESIGN §3.1). El slug en inglés
 * sale siempre de la entrada en español, así una traducción no cambia la URL.
 */
export async function getServices(locale: Locale): Promise<ServiceEntry[]> {
  const source = await getLocalizedEntries('services', defaultLocale);
  const entries = locale === defaultLocale ? source : await getLocalizedEntries('services', locale);
  return entries.map((entry) => {
    const enSlug = source.find((item) => item.slug === entry.slug)?.enSlug ?? entry.slug;
    const paths = servicePaths(entry.slug, enSlug);
    return { ...entry, paths, href: withBase(paths[locale]) };
  });
}
