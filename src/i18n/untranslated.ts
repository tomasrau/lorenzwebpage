/**
 * Marcador de textos sin traducir (ROADMAP E2, tarea 2).
 *
 * Hasta E5, la versión en inglés muestra "[EN] " + el texto en español en todo lo que todavía no
 * tiene traducción validada. Así la revisión detecta a simple vista qué falta, y nunca se publica
 * una traducción inventada.
 */

export const UNTRANSLATED_MARK = '[EN] ';

/** Claves cuyo valor no es texto para leer (identificadores, rutas, valores de formulario). */
const RAW_KEYS = new Set(['id', 'slug', 'enSlug', 'href', 'icon', 'value', 'unit', 'formValue', 'service']);

export type DeepPartial<T> = T extends readonly (infer U)[]
  ? readonly U[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

/** Devuelve una copia con cada texto marcado como pendiente de traducción. */
export function markUntranslated<T>(value: T, key?: string): T {
  if (typeof value === 'string') {
    // Sin letras (puntuación entre enlaces, por ejemplo) no hay nada que traducir.
    const isText = !(key && RAW_KEYS.has(key)) && /\p{L}/u.test(value);
    return (isText ? `${UNTRANSLATED_MARK}${value}` : value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => markUntranslated(item, key)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, markUntranslated(v, k)])
    ) as T;
  }
  return value;
}

/**
 * Combina el diccionario base con las traducciones disponibles. Lo que no está en `translated`
 * queda marcado. Las listas se reemplazan enteras: una lista traducida a medias no existe.
 */
export function withFallback<T>(base: T, translated: DeepPartial<T>, key?: string): T {
  if (translated === undefined) return markUntranslated(base, key);
  if (Array.isArray(base) || typeof base !== 'object' || base === null) return translated as T;
  return Object.fromEntries(
    Object.entries(base).map(([k, v]) => [
      k,
      withFallback(v, (translated as Record<string, unknown>)[k] as DeepPartial<typeof v>, k)
    ])
  ) as T;
}
