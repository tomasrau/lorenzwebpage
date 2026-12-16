# Contenido e idiomas

Guía para editar los textos del sitio, en español y en inglés.

## Dónde está cada texto

| Tipo de texto | Ubicación | Formato |
|---|---|---|
| Textos de interfaz (títulos de sección, botones, formulario, pie, metadatos) | `src/i18n/es.ts` y `src/i18n/en.ts` | Objeto TypeScript por sección |
| Ítems que se repiten (servicios, pasos del método, problemas, escenarios) | `src/content/<colección>/<idioma>/<slug>.yaml` | Un archivo YAML por ítem |
| Datos de contacto (email, WhatsApp, endpoint del formulario) | `src/i18n/site.ts` | No dependen del idioma |
| URL de cada página por idioma | `src/i18n/config.ts` (`routes`) | Alimenta canonical, `hreflang`, el selector de idioma y `sitemap.xml` |

Los componentes no contienen textos visibles. El tablero de la portada (`DashboardMock`) toma rótulos y cifras de `dashboard` en `es.ts` y `en.ts`. Es ilustrativo, lleva el rótulo "Tablero ilustrativo" y formatea las cifras con `Intl` según el idioma.

## Versión en inglés

- Las páginas en inglés están bajo `/en/` y usan las mismas vistas (`src/views/`) que las páginas en español.
- `src/i18n/en.ts` tiene las mismas claves que `es.ts`, y lo controla el tipo `Dictionary`. Si se suma una clave en español sin traducirla, la página muestra **`[EN]` + el texto en español**, para que se vea lo que falta.
- Cada colección tiene su carpeta `en/` con los mismos archivos que `es/`. Si falta un archivo en inglés, se muestra el español marcado con `[EN]`.
- Para traducir un texto de interfaz, se completa la clave en el objeto `translated` de `en.ts`. Las listas se traducen completas.
- No se marcan los valores que no son texto (`href`, `icon`, `value`, `unit`, `id`, `slug`, `enSlug`, `formValue`, `service`) ni los textos sin letras.

## Colecciones

| Colección | Ítems | Campos | Dónde se usa |
|---|---|---|---|
| `services` | 5 | `order`, `icon`, `enSlug?`, `title`, `summary?`, `description[]`, `features[]`, `formValue` | Portada, índice de servicios, página de cada servicio, pie y formulario |
| `method` | 5 | `order`, `title`, `description`, `deliverable` | Método (portada y páginas de servicio) |
| `problems` | 4 | `order`, `tag`, `title`, `description` | Problema (portada) |
| `scenarios` | 5 | `order`, `service`, `tab`, `segment`, `title`, `context`, `solution` | Escenarios (portada) |

**Servicios.** Cada archivo es una línea de servicio con su página, en `/servicios/<archivo>/` y `/en/services/<enSlug>/`. El mismo `title` se usa en la portada, la página, el pie y el formulario. `formValue` es lo que llega por email: no se traduce y no se cambia una vez publicado. `icon` es un nombre de `src/components/ui/icons.ts`, y `enSlug` va solo en el archivo en español. La página de Quantitative Research aclara que Lorenz no gestiona carteras ni da recomendaciones de inversión; esa aclaración tiene que quedar si se edita el texto.

**Escenarios.** Hay uno por línea de servicio, cada uno en una industria, y se rotulan como ilustrativos. `service` es el nombre del archivo del servicio en español: la pestaña muestra ese servicio y el panel enlaza a su página. Si el servicio no existe, el build falla. La propuesta es una solución de datos o analytics, va en infinitivo ("Reunir…", "Construir…") para que no se lea como un caso de cliente y no nombra herramientas.

## Reglas de redacción

- Voseo en todo el sitio en español; inglés de EE. UU. en la versión inglesa.
- "PyMEs" es la única grafía.
- Sin cifras de resultados, casos, clientes ni testimonios que no sean reales. Lo ilustrativo se rotula como tal.
- Sin superlativos ni afirmaciones absolutas ("garantizamos", "en tiempo real", "de primer nivel").
- Sin rayas (—) y sin dos puntos para explicar: se usa punto y coma o una oración nueva.
- Las cifras siguen el formato de cada idioma: coma decimal en español y punto decimal en inglés.

## Claves del diccionario de interfaz

| Sección | Claves |
|---|---|
| `meta` | `{home, services, about, contact, privacy, notFound}.{title, description}` |
| `languageSwitch` | `ariaLabel` |
| `nav` | `home`, `services`, `method`, `about`, `contact`, `cta` (las URL salen de `routes`) |
| `hero` | `eyebrow`, `title`, `lead`, `primaryCta`, `secondaryCta`, `toolsLabel` |
| `tools` | Herramientas de la franja de la portada (`ToolMarquee`) |
| `dashboard` | `label`, `nav[]`, `eyebrow`, `title`, `period`, `comparison`, `kpis[]` (`label`, `value`, `unit`, `delta`), `deltaSuffix`, `trendTitle`, `trendSeries[]`, `cashTitle`, `mixTitle`, `mix[]` (`label`, `value`) |
| `capabilities` | `eyebrow`, `title`, `lead`, `integration.{eyebrow, title, text, nodes.{erp, banks, crm, operations, hub}}`, `finance.{eyebrow, title, text, tags[]}`, `automation.{eyebrow, title, text, steps[]}` |
| `problem` | `eyebrow`, `title`, `lead` |
| `approach` | `eyebrow`, `title`, `lead`, `note`, `differentiators[]` (`title`, `text`) |
| `services` | `eyebrow`, `title`, `lead`, `cardLink`, `allLink`, `featuresTitle`, `backLink`, `othersTitle` |
| `scenarios` | `eyebrow`, `title`, `lead`, `illustrativeLabel`, `solutionLabel`, `serviceLabel` |
| `method` | `eyebrow`, `title`, `lead`, `deliverableLabel` |
| `about` | `eyebrow`, `title`, `lead`, `focusTitle`, `focus`, `conceptTitle`, `concept`, `teamTitle`, `photoAlt`, `person.{name, role}`, `profileTitle`, `experience.{value, label}`, `languagesTitle`, `languages`, `bio[]`, `skillsTitle`, `skills[]`, `educationTitle`, `thesisLabel`, `education[].{title, place, thesis}`, `certificationsTitle`, `certifications[].{title, place}` |
| `contact` | `eyebrow`, `title`, `lead`, `details.{email, whatsapp, meeting}`, `form.{title, emailSubject, submit, sending}`, `form.{name, email, company, role, message}.{label, placeholder}`, `form.service.{label, otherOption}`, `form.consent.{before, link, after}`, `form.success.{title, text}`, `form.error.{before, after}` |
| `footer` | `tagline`, `navTitle`, `servicesTitle`, `copyright` (con `{year}`), `privacy` |
| `notFound` | `eyebrow`, `title`, `text`, `homeLink` |
| `privacy` | `logoAlt`, `eyebrow`, `title`, `updated`, `sections[]` |
| `ui` | `skipLink`, `menu.{open, close, navLabel}`, `languageSwitch.groupLabel`, `footer.contactTitle`, `form.requiredHint`, `form.errors.{required, email, consent}` |

Los nombres de los idiomas en el selector ("Español", "English") no se traducen: están en `localeNames` (`src/i18n/config.ts`).

## Agregar una página

1. Agregar la ruta en ambos idiomas a `routes` (`src/i18n/config.ts`).
2. Crear la vista en `src/views/` con `SiteLayout` y una página por idioma en `src/pages/` que la monte.
3. Pasar `paths={routes.<clave>}` a `SiteLayout`. El `hreflang`, la canonical, el selector de idioma y el `sitemap.xml` se actualizan solos.

Para agregar una línea de servicio, ver el README.
