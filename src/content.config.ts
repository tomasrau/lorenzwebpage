/**
 * Content Collections (ROADMAP E2 · R-04, A-51).
 *
 * Un archivo YAML por ítem, en una carpeta por idioma: src/content/<colección>/<idioma>/<slug>.yaml.
 * El español es la fuente; si falta la versión en inglés de un ítem, se muestra el español marcado
 * como pendiente (ver src/i18n/content.ts).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = (name: string) => glob({ pattern: '*/*.yaml', base: `./src/content/${name}` });

/**
 * Líneas de servicio (REDESIGN §3.1). Cada una tiene su página: /servicios/<slug>/ y
 * /en/services/<enSlug>/. El mismo nombre se usa en tarjetas, página, pie y formulario (A-24).
 */
const services = defineCollection({
  loader: localized('services'),
  schema: z.object({
    order: z.number(),
    /** Ícono de línea (nombre de src/components/ui/icons.ts). No se traduce. */
    icon: z.string(),
    /** Slug de la URL en inglés. Solo en la entrada en español; no se traduce. */
    enSlug: z.string().optional(),
    title: z.string(),
    /** Una frase para la tarjeta del índice y de la portada. */
    summary: z.string().optional(),
    /** Párrafos de la página del servicio. */
    description: z.array(z.string()),
    features: z.array(z.string()),
    /** Valor que llega por email en el formulario; no se traduce. */
    formValue: z.string(),
    /**
     * Etapas propias del servicio. Si no las tiene, la página muestra el método general
     * (colección `method`). Las usan las líneas de research, que siguen un proceso de investigación.
     */
    process: z
      .object({
        title: z.string(),
        steps: z.array(z.object({ title: z.string(), description: z.string(), deliverable: z.string() })).min(3)
      })
      .optional()
  })
});

const method = defineCollection({
  loader: localized('method'),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    description: z.string(),
    deliverable: z.string()
  })
});

const problems = defineCollection({
  loader: localized('problems'),
  schema: z.object({
    order: z.number(),
    tag: z.string(),
    title: z.string(),
    description: z.string()
  })
});

/**
 * Escenarios de aplicación ilustrativos (decisión D2, REDESIGN §3.3 sección 5): no son casos reales
 * y no llevan métricas (A-17). Cada uno muestra cómo una línea de servicio resuelve el problema de
 * una industria (16/12/2026); la propuesta es conceptual y no nombra herramientas.
 */
const scenarios = defineCollection({
  loader: localized('scenarios'),
  schema: z.object({
    order: z.number(),
    /** Línea de servicio que aplica: nombre del archivo del servicio en español. No se traduce. */
    service: z.string(),
    tab: z.string(),
    segment: z.string(),
    title: z.string(),
    context: z.string(),
    solution: z.string()
  })
});

export const collections = { services, method, problems, scenarios };
