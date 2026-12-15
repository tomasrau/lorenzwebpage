# REDESIGN · Propuesta de rediseño de lorenz.ar

**Versión:** 1.0 · **Fecha:** 15/12/2026 · **Estado:** para aprobación
**Base:** [AUDIT.md](AUDIT.md) (hallazgos `A-xx`, decisiones `D1–D4`, pendientes `P1–P7`) · **Ejecución:** [ROADMAP.md](ROADMAP.md)
**Fuente visual principal:** *Manual de marca Lorenz v1.0* (cuando este documento cita "§x", se refiere a la sección de `Guia_de_marca_Lorenz.md`, el resumen en texto del manual).

Las mejoras técnicas llevan ID `R-xx`. Cada propuesta indica qué hallazgos resuelve.

---

## 1. Principios rectores

Los cuatro principios salen de los atributos del manual (p. 5) y de las decisiones tomadas:

1. **Rigor visible.** Nada es decorativo. Cada elemento informa o estructura, el símbolo y la textura salen de un cálculo real (el sistema de Lorenz) y el color se usa para informar. *(Atributo 1 del manual.)*
2. **Sofisticación por sustracción.** Mucho aire, paleta contenida, un solo acento y ningún efecto. "La calma de quien tiene los datos ordenados." *(Atributo 2.)*
3. **Verdad antes que persuasión.** Ninguna cifra, cliente o caso que no sea real y verificable. Lo ilustrativo se rotula como tal. *(Manual §1, D2, A-11, A-17.)*
4. **Un sistema, dos idiomas.** Español e inglés desde el lanzamiento, con el mismo diseño, formatos regionales correctos y contenido mantenido en un solo lugar. *(D3, A-43, A-51.)*

---

## 2. Dirección creativa y visual

### 2.1 Concepto: "el sitio como un informe de research"

El manual ya resuelve la estética de Lorenz en sus aplicaciones: informe A4, presentación, tablero y portada web (capítulo 05; por ejemplo, pp. 47–50). La propuesta es que **el sitio se lea como un informe bien editado**: secciones numeradas (`01 · SERVICIOS`), etiqueta en Violeta, título en SemiBold, filetes en Línea que separan bloques, tarjetas Blanco sobre Papel y cifras tabulares. La metáfora de marca, "del caos, un orden" (p. 6), aparece en un solo lugar: el **atractor de Lorenz** en líneas finas, como en la portada del manual y en la plantilla web (p. 50).

Esta dirección diferencia a Lorenz de las dos estéticas que el brief pide evitar:

| Estética a evitar | Rasgos (varios presentes hoy) | Respuesta del rediseño |
|---|---|---|
| Consultora tecnológica genérica | Fondo negro, tablero 3D inclinado, *glow* violeta, redes de nodos luminosos, íconos genéricos en grillas de seis | Fondo Papel, ningún efecto, diagramas propios y planos, sin redes luminosas (§5.5) |
| Interfaz "hecha por IA" | Degradés difusos, vidrio esmerilado, titulares centrados de 8 rem con *tracking* extremo, métricas redondas inventadas, *reveal* en cada elemento | Titulares a la izquierda con la escala del manual, movimiento mínimo y con sentido, cifras solo si son reales |

### 2.2 Lineamientos visuales

| Aspecto | Lineamiento | Fuente | Resuelve |
|---|---|---|---|
| Modo | **Claro por defecto**: fondo Papel, tarjetas Blanco, texto Tinta. Bandas Tinta (con el atractor en Grafito) solo en el footer y en el CTA final, para acercarse al 18 % de Tinta | §3.2–3.3 | A-06 |
| Acento | Violeta `#5A3FE6` **una vez por vista**: CTA primario, etiqueta de sección o cifra clave, nunca los tres juntos. Coral, Ámbar y Magenta, solo dentro de gráficos | §3.1, checklist 3 | A-05 |
| Tipografía | Host Grotesk 400, 500 y 600. Títulos en 600, texto en 400 y etiquetas en 500, todo a la izquierda | §4 | A-04, A-09, A-10 |
| Jerarquía | Superficie (Blanco sobre Papel) y filetes (Línea). **Sin sombras, degradés, desenfoques ni 3D** | §5.1 | A-07 |
| Radios | 0 en general, 4 px en tarjetas, 8 px en campos de formulario y píldora en botones | §5.1 | A-08 |
| Textura | El atractor real en líneas de 1 px: Arena sobre Papel, Grafito sobre Tinta. Se recorta y amplía, nunca se deforma ni se colorea | §5.2 | A-13, A-27 |
| Íconos | Línea de 1,75 px en grilla de 24 px, sin rellenos. Solo donde ayudan a escanear (contacto, pasos), nunca como adorno de tarjeta | §5.4 | A-12 |
| Fotografía | Una sola: la persona del equipo (D4), en "Nosotros", **sin filtros**. Mejora opcional: una sesión nueva con luz natural (la foto actual es *low-key*, y el manual pide luz natural, §5.5) | §5.5, D4 | A-13 |
| Datos | No se muestran tableros ni KPI con cifras en el lanzamiento. Si más adelante se usan gráficos, siguen §5.3 y llevan "Datos de ejemplo" cuando no son reales | §1, §5.3 | A-11 |
| Movimiento | Sin secuestro del scroll. Solo transiciones breves de estado (*hover*, foco, menú) y, como opción, un **trazado del atractor** de unos 1,5 s al cargar el hero, que se desactiva con `prefers-reduced-motion` | — (derivado) | A-27, A-30 |

### 2.3 Referencia de la portada

La plantilla "Web · Portada" del manual (p. 50; archivo `05_Aplicaciones/SVG/lorenz_web_portada.svg`) es el punto de partida del hero:

```
┌────────────────────────────────────────────────────────────────────────┐
│ [logo horizontal sin slogan]   Servicios  Método  Nosotros  ES/EN  (Solicitar diagnóstico) │
│                                                             ╭─────╮     │
│ BUSINESS INTELLIGENCE · ARGENTINA Y ESTADOS UNIDOS        ╭─╯ ╭─╮ ╰─╮   │
│ Titular en Display, 2 líneas                              │  (atractor) │ │
│ Bajada en Cuerpo grande, 1–2 líneas                       ╰─╮ ╰─╯ ╭─╯   │
│ (Botón primario Violeta)  (Botón secundario borde Tinta)    ╰─────╯     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Arquitectura de información y navegación

### 3.1 Mapa del sitio (ES y EN)

Se pasa de una sola URL a un **sitio chico de varias páginas**. Así cada línea de servicio tiene su URL indexable en ambos idiomas (A-43), sin que sumar páginas cueste más: todas las páginas de servicio comparten una plantilla alimentada por datos (R-04).

| Página | ES | EN | Contenido |
|---|---|---|---|
| Inicio | `/` | `/en/` | Resumen del posicionamiento, el problema, el enfoque, los servicios, el método y el CTA |
| Servicios (índice) | `/servicios/` | `/en/services/` | Las líneas de servicio con su descripción |
| Servicio (×N) | `/servicios/<slug>/` | `/en/services/<slug>/` | Qué resuelve, qué incluye, entregables, para quién y CTA |
| Nosotros | `/nosotros/` | `/en/about/` | Quiénes son, mercados (Argentina y EE. UU.), foco sectorial, la persona del equipo (D4, P3) y el concepto de marca |
| Contacto | `/contacto/` | `/en/contact/` | Formulario y canales |
| Privacidad | `/privacidad/` | `/en/privacy/` | Texto legal actual y su traducción |
| 404 | `/404` | (compartida y bilingüe) | Mensaje y vuelta al inicio |

**Líneas de servicio propuestas** (D1). Reorganizan contenido que ya existe, sin inventar oferta. El catálogo final depende de P1 y P2:

| Línea | Origen del contenido | Estado |
|---|---|---|
| Business Intelligence | `Services.astro` (Business Intelligence) + `Methodology.astro` (KPIs) | Contenido existente, a reescribir |
| Inteligencia financiera y control de gestión | `Services.astro` (Inteligencia Financiera, Analytics Estratégico) | Contenido existente, a reescribir |
| Arquitectura e ingeniería de datos | `Services.astro` (Arquitectura de Datos) + `Trust.astro` (propiedad de los datos) | Contenido existente, a reescribir |
| Automatización de procesos | `Services.astro` (Automatización, Consultoría Tecnológica) | **P2**: confirmar si sigue en la oferta |
| Quantitative Research | — | **P1**: contenido a definir con vos. La estructura de la página queda lista |

### 3.2 Navegación

- **Encabezado:** logo (vuelve al inicio) · Servicios · Método · Nosotros · Contacto · selector ES/EN · botón píldora "Solicitar diagnóstico". Se elimina "Casos" porque no hay casos reales (D2), y "Soluciones", porque era ambiguo (A-25).
- **Móvil:** menú desplegable de pantalla completa sobre Papel, con cierre por Escape y gestión del foco (A-39).
- **Pie (Tinta):** logo horizontal con slogan en Papel (≥ 200 px, §2.4), navegación, líneas de servicio, contacto, privacidad e idioma.
- **Selector de idioma:** enlaza a la **página equivalente** del otro idioma, no a la portada.

### 3.3 Estructura y jerarquía de la página de inicio

El orden sigue la secuencia "problema → enfoque → oferta → prueba de método → acción". Pasa de 9 secciones redundantes a 7 secciones (más el pie), y cada una tiene un único propósito (A-20, A-26):

| # | Sección | Propósito | Contenido (origen) | Resuelve |
|---|---|---|---|---|
| 0 | **Hero** | Decir qué hace Lorenz, para quién y dónde en 5 segundos | Etiqueta (mercados), titular, bajada, CTA primario y secundario, atractor | A-21, A-27, A-11 |
| 1 | **El problema** | Que el lector se reconozca | 3 problemas consolidados (de `Problem` + `ConsultingValue`) en una lista con filetes | A-20 |
| 2 | **Enfoque** | Diferenciarse | Tesis "La tecnología es el medio. Decidir mejor es el objetivo." (existente) + 3 diferenciales: criterio financiero, propiedad de los datos y autonomía (de `Trust`) | A-18, A-22 |
| 3 | **Servicios** | Orientar hacia la línea correcta | Tarjeta por línea (título, 1 frase, enlace a su página), incluida Quantitative Research | A-15, A-16, A-24 |
| 4 | **Método** | Demostrar rigor con algo verificable: el proceso | Las 5 etapas con su entregable (de `Methodology`, el contenido más sólido) | — (fortaleza) |
| 5 | **Dónde aplicamos** | Hacer tangible la oferta **sin cifras** | Escenarios rotulados "Escenario ilustrativo", reescritos a partir de los 4 casos actuales y sin métricas, como lista estática (sin pestañas). Se quita si no se aprueba | A-17, A-33, A-37 |
| 6 | **CTA final** (banda Tinta) | Convertir | Titular corto, CTA primario y canales secundarios | A-28 |

### 3.4 Lineamientos de contenido

- **Tono (§5.6):** claro, preciso y ejecutivo. El dato primero y la conclusión antes del detalle. Sin superlativos ni afirmaciones absolutas ("garantizamos", "de primer nivel"). Las herramientas se nombran como **prueba**, nunca como titular (A-18, A-22).
- **Tratamiento:** uno solo en todo el sitio (A-19). Recomendación: **voseo rioplatense**, coherente con el brief y con la mayor parte del texto actual. Pendiente de confirmación (P4).
- **Inglés:** inglés de EE. UU. (mercado declarado), con formatos `1,240.5`, `16.1%` y `12/15/2026` (§4.3). Lo traduce y adapta el equipo, y vos lo validás.
- **Titulares candidatos para el hero** (requieren aprobación; ninguno afirma datos):
  - ES: "Datos claros para decisiones financieras." (texto de muestra de la plantilla del manual, p. 50) / EN: "Clear data for financial decisions."
  - ES: "Orden en los datos. Certeza en las decisiones." (derivado del concepto de marca, p. 6) / EN: "Order in your data. Certainty in your decisions."

---

## 4. Experiencia de usuario y objetivos de conversión

| Objetivo | Acción | Diseño |
|---|---|---|
| **Primario** | Solicitar diagnóstico (formulario) | CTA Violeta en el encabezado, el hero, cada página de servicio y el CTA final. Un solo primario por vista |
| Secundario | Ver servicios o método | Botón secundario con borde Tinta en el hero y enlaces internos |
| Alternativo | WhatsApp y email | Se muestran como opciones de texto en Contacto y en el CTA final. El **botón flotante** queda condicionado a P5. Si se mantiene, usa Tinta con ícono Papel, coherente con la marca (A-14) |

**Formulario** (A-29), reutilizando la lógica de `Contact.astro`:
- Campos: nombre*, email*, empresa*, línea de servicio (generada desde el catálogo, A-24), mensaje* y cargo (opcional, como hoy), más el consentimiento*.
- Campo oculto con el idioma de origen. Asunto del email por idioma.
- Estados de éxito y error con la paleta: Tinta sobre Blanco con filete Violeta o Coral, y el mensaje con signo y texto, no solo color (§5.3).
- Se mantiene FormSubmit (sin backend ni costo). Antes del lanzamiento hay que verificar la activación (A-29).
- Se mantiene "diagnóstico sin costo de 30 minutos" solo si confirmás que sigue vigente (P5, A-31).

**Medición:** no se agrega analítica hasta resolver P7. Sin datos, el criterio de éxito del lanzamiento es cualitativo y técnico (ver los criterios en [ROADMAP.md](ROADMAP.md)).

---

## 5. Adaptación del Design System al entorno web

### 5.1 Tokens (R-01)

- **Fuente:** `04_Tokens/web/lorenz.css` (`--lz-*`, generado del manual: "No editar a mano"). Se copia **sin cambios** a `src/styles/lorenz.css` para que la trazabilidad con el paquete sea directa.
- **Puente a Tailwind 4:** el `tailwind.preset.js` es v3 y no se puede importar (A-55). Se crea `src/styles/theme.css` con `@theme` que **referencia** las variables `--lz-*`:
  - Primitivos: `--color-lz-tinta: var(--lz-color-tinta)`, `--color-lz-papel`, la escala `--color-lz-violeta-50…900`, etc.
  - Semánticos (roles de §3.3): `--color-bg`, `--color-surface`, `--color-fg`, `--color-fg-2`, `--color-fg-3`, `--color-line`, `--color-line-strong`, `--color-accent`. Apuntan a `--lz-bg`, `--lz-surface`, etc., que `lorenz.css` ya redefine en modo oscuro. El modo oscuro queda **preparado pero no se activa** en v1.
  - Radios `--radius-sm/md/pill`, la fuente `--font-sans` y el espaciado en múltiplos de 8.
- Los componentes usan **solo** utilidades semánticas (`bg-bg`, `text-fg-2`, `border-line`). Se eliminan los tokens `brand-*` y todos los hex sueltos (A-05, A-52).

### 5.2 Tipografía (R-02)

- Host Grotesk **autoalojada** desde `03_Tipografia/web`, solo con los pesos que se usan: 400, 500 y 600 (~66 KB en total). Se precargan 400 y 600 y se usa `font-display: swap`. Se eliminan Google Fonts y su `preconnect` (A-04, A-46).
- `font-variant-numeric: tabular-nums` global (§4).
- **Escala responsive (derivación propia, A-57, a aprobar).** El manual define tamaños de pantalla de escritorio. En la web se escalan con `clamp()` entre 375 px y 1440 px de ancho, conservando peso, interlineado proporcional y *tracking*:

| Estilo | Móvil | Escritorio (= manual) | Peso / tracking |
|---|---|---|---|
| Display | 40/46 | 72/80 | 600 / −3 % |
| Titular 1 | 34/40 | 52/60 | 600 / −2,5 % |
| Titular 2 | 28/34 | 36/44 | 600 / −2 % |
| Titular 3 | 22/30 | 26/34 | 600 / −1 % |
| Cuerpo grande | 18/28 | 20/30 | 400 |
| Cuerpo | 17/26 | 17/26 | 400 |
| Pequeño | 14/20 | 14/20 | 400 |
| Etiqueta | 13/16 | 13/16 | 500 / +9 %, mayúsculas |

### 5.3 Retícula y espaciado

- 12 columnas en escritorio, 8 en tableta y 4 en móvil. Medianil de 24 px (§5.1).
- Márgenes laterales de 96 px desde 1440 px (§5.1, pantalla 16:9), 48 px en tableta y 24 px en móvil. El contenido tiene un máximo de 1440 px.
- Separación vertical entre secciones: 128 px en escritorio y 64 px en móvil. Dentro de cada bloque, múltiplos de 8.
- Línea de lectura de 55 a 85 caracteres (§4.2): los párrafos llevan `max-width: 65ch`.

### 5.4 Logo, favicons y OG

| Uso | Archivo del paquete | Regla |
|---|---|---|
| Encabezado | `lorenz_horizontal_sin-slogan_tinta.svg` | ≥ 110 px. Sin slogan, porque el encabezado no llega a los 200 px (§2.4) |
| Pie (Tinta) | `lorenz_horizontal_con-slogan_papel.svg` | ≥ 200 px, área de protección X |
| Nosotros / 404 | `lorenz_isotipo_tinta.svg` | ≥ 16 px |
| Favicons | `01_Logos/Favicon_App/*` (ico, 32, 192, 512, apple-touch) | Reemplazan los de Astro y del tangram (A-02) |
| OG | `lorenz_portada_compartir_link_og_1200x630_claro.png` (redes) | Una para ES y EN (es gráfica, sin texto de idioma); en E6 se evalúa una por idioma (A-45) |

**Peso del logo (A-49):** los SVG maestros se sirven como **archivo externo** (`<img src>`), que se cachea entre páginas, y nunca *inline*. Si querés bajar el peso con versiones optimizadas de igual geometría visible, se decide en P6 y se valida superponiéndolas al maestro.

### 5.5 El atractor (R-03)

El atractor de la textura se **genera en el build** con un componente Astro: integración numérica de las ecuaciones de Lorenz (σ = 10, ρ = 28, β = 8/3, los mismos parámetros del isotipo, §1) y proyección x–z a un `<path>` SVG simplificado, con densidad controlada (objetivo < 20 KB).
- **Por qué no exportarlo de `lorenz_web_portada.svg`:** ese archivo pesa 444 KB, y el generador ofrece recortes por breakpoint y control de peso sin depender de assets externos. Además es coherente con "el símbolo sale de un cálculo real" (p. 5).
- **Validación:** se superpone a la plantilla del manual (p. 50). Si no coincide visualmente, se usa el recorte extraído y optimizado de la plantilla.

### 5.6 Accesibilidad del sistema

Valores calculados con WCAG 2.1:

| Par | Contraste | Uso permitido |
|---|---|---|
| Tinta / Papel | 16,27:1 | Todo texto |
| Grafito / Papel | 12,6:1 | Texto secundario |
| Pizarra / Papel | 4,50:1 | Texto terciario **≥ 14 px**. Es el límite del manual, nada más claro |
| Violeta / Papel · Blanco | 5,71 · 6,39:1 | Enlaces, etiquetas, botón (texto Blanco sobre Violeta: 6,39:1) |
| Violeta claro / Tinta | 5,40:1 | Acento sobre las bandas Tinta |
| Arena / Papel | 1,62:1 | **Solo** filetes decorativos. **No** como borde de campos de formulario (WCAG 1.4.11 exige 3:1) |
| Coral / Papel | 2,76:1 | **No sirve** como indicador de foco sobre fondos claros (1.4.11) |

**Derivaciones a aprobar (A-57):**
- El manual define `--lz-focus: Coral`. Para el **foco de teclado** sobre fondos claros se propone un anillo **Tinta de 2 px con 2 px de separación**, y Papel sobre las bandas Tinta. Coral queda para errores de formulario, siempre acompañados de texto.
- Los bordes de los campos de formulario van en **Pizarra** (4,50:1) en lugar de Arena.

### 5.7 Íconos y cifras

- Los íconos son SVG de Lucide (MIT, trazo 1,75 según §5.4). Se **copian los pocos que se usan** en un componente `Icon`, sin instalar la librería.
- Hay un helper de formato numérico con `Intl.NumberFormat` (`es-AR` / `en-US`) y el signo menos real "−" (§4.3), listo para cuando haya cifras reales.

---

## 6. Catálogo de componentes reutilizables

| Componente | Responsabilidad | Variantes / props | Reemplaza | Resuelve |
|---|---|---|---|---|
| `Logo` | Inserta el archivo maestro correcto y aplica el ancho mínimo | `version` (horizontal, isotipo), `slogan`, `tone` (tinta, papel) | `<img>` PNG en Navbar, Footer y privacidad | A-01, A-03 |
| `Button` | Acción | `primary` (Violeta), `secondary` (borde Tinta), `onInk` (Papel). Píldora, 48 px de alto | Clases repetidas | A-05, A-08 |
| `Label` | Etiqueta de sección | `accent` o neutra | `span` con *tracking* arbitrario | A-10 |
| `Section` + `SectionHeader` | Contenedor, ritmo vertical, tono (`paper`, `surface`, `ink`), numeración `01 ·` | `tone`, `number`, `label`, `title`, `intro` | `section` y `div` con hex | A-06, A-52 |
| `Card` | Superficie Blanco sobre Papel, radio 4, padding 32, sin sombra | `as`, `href` | `rounded-[2rem]` y variantes | A-07, A-08 |
| `ServiceCard` | Resumen de línea de servicio con enlace | Datos de `services` | Tarjetas de `Services.astro` | A-24, A-51 |
| `StepList` | Método en pasos numerados con entregable | Datos de `method` | `Methodology.astro` | A-51 |
| `ScenarioList` | Escenarios ilustrativos rotulados, sin cifras | Datos de `scenarios` | Pestañas de `UseCases.astro` | A-17, A-37 |
| `Attractor` | Textura generada en el build | `tone`, `crop`, `animate` | Tablero 3D y red de nodos | A-11, A-13, A-27 |
| `ContactForm` | Formulario AJAX accesible y bilingüe | `locale`, `services` | `Contact.astro` (se reutiliza la lógica) | A-29 |
| `Header` / `MobileMenu` | Navegación, selector de idioma y CTA | `locale`, `current` | `Navbar.astro` | A-25, A-39 |
| `Footer` | Pie Tinta | `locale` | `Footer.astro` | A-05 |
| `LanguageSwitch` | Enlace a la página equivalente | `locale`, `alternate` | — | A-43 |
| `Icon` | SVG lineales de 1,75 px | `name`, `size` | SVG inline heterogéneos | A-12 |
| `SEO` (en `Layout`) | Meta, OG, Twitter, `hreflang`, canonical, JSON-LD | `title`, `description`, `locale`, `alternates` | `<head>` actual | A-41, A-42, A-44 |

**Componentes que no se construyen:** KPI, gráficos y pestañas no se construyen en v1 porque no hay contenido real que los necesite (principio 3). Se agregan cuando haya datos verificables.

---

## 7. Mejoras técnicas justificadas

Las mejoras usan lo que ya tiene el stack. **No se propone migrar de tecnología:** Astro 6 y Tailwind 4 cubren i18n, páginas por datos, imágenes y tokens. Tampoco se agregan **dependencias nuevas**, y se elimina una (GSAP).

| ID | Mejora | Justificación | Resuelve |
|---|---|---|---|
| R-01 | Tokens del DS (`lorenz.css`) con puente `@theme` y utilidades semánticas | Una sola fuente de verdad trazable al paquete | A-05, A-52, A-55 |
| R-02 | Host Grotesk autoalojada (3 pesos), sin Google Fonts | Marca + elimina la cadena bloqueante y la petición a terceros | A-04, A-46 |
| R-03 | Hero estático con el atractor generado en el build y **eliminación de GSAP** | −115,7 KB de JS (−45,4 KB gzip), sin secuestro del scroll | A-27, A-47, A-32, A-34, A-38 |
| R-04 | Contenido en archivos de datos por idioma: Content Collections de Astro (incluidas) para servicios y archivos `src/i18n/{es,en}` para la interfaz | Habilita ES + EN, elimina la duplicación y deja el texto editable sin tocar el markup | A-51, A-19, A-24 |
| R-05 | i18n nativo de Astro: `defaultLocale: 'es'`, `locales: ['es','en']`, español sin prefijo | Conserva las URL actuales en español | A-43 |
| R-06 | `sitemap.xml` generado por un endpoint propio (`src/pages/sitemap.xml.ts`) con alternativas por idioma | Sin dependencias y siempre actualizado | A-44 |
| R-07 | JSON-LD `ProfessionalService` + `WebSite` **solo con datos documentados**: nombre, URL, email, logo y `areaServed` AR/US | Resultados enriquecidos, sin inventar datos | A-42 |
| R-08 | Corrección de metadatos: `twitter:*` con `name`, `og:locale` y `og:locale:alternate`, `hreflang` y `x-default`, sin `meta title` | Cumplimiento de las especificaciones | A-41, A-44 |
| R-09 | Foto del equipo con `<Picture>` de Astro (AVIF/WebP, `srcset`) | Peso adecuado por dispositivo | A-48 |
| R-10 | Página 404 propia | Recupera la navegación perdida | A-44 |
| R-11 | Higiene del repo: los paquetes de marca, a `.gitignore`. Solo los assets usados se copian a `public/brand/` y `src/assets/brand/`, con el origen anotado. Se eliminan los logos y favicons anteriores | Evita commitear 48 MB y deja trazabilidad de assets | A-53, A-56 |
| R-12 | Patrones de accesibilidad: enlace de salto, menú con Escape y foco, foco visible (§5.6), contraste por tokens, decorativos con `aria-hidden` | WCAG 2.1 AA | A-35 a A-40 |
| R-13 | Verificación por etapa con herramientas **no instaladas en el proyecto**: Lighthouse y axe desde el navegador o con `npx` puntual | Control de calidad sin sumar dependencias | — |
| R-14 | README actualizado: sistema de marca, estructura de contenido, i18n y cómo agregar un servicio | Mantenibilidad | A-54 |

**Lo que no se propone, y por qué:**
- **CMS:** el contenido cambia poco y los archivos de datos alcanzan.
- **Selector de modo oscuro:** los tokens quedan listos, pero agrega complejidad sin un pedido explícito.
- **Analítica:** depende de P7.
- **Migrar el formulario a backend propio:** FormSubmit cubre la necesidad actual.

---

## 8. Matriz de trazabilidad

Cada hallazgo de severidad alta tiene una respuesta en la propuesta y una etapa en el roadmap:

| Hallazgo (Alta) | Propuesta | Etapa ([ROADMAP.md](ROADMAP.md)) |
|---|---|---|
| A-01 Logo anterior | §5.4, `Logo` | E1 |
| A-02 Favicon de Astro | §5.4 | E0 |
| A-04 Tipografía | R-02 | E1 |
| A-05 Paleta | R-01, §2.2 | E1 |
| A-11 Tablero con cifras ficticias | §2.2 Datos, R-03 | E4 |
| A-15 Posicionamiento | §3.1, §3.3 | E5 |
| A-16 Quant ausente | §3.1 (línea Quant, P1) | E5 |
| A-17 Casos no reales | §3.3 sección 5, `ScenarioList` | E4 (estructura) y E5 (texto) |
| A-27 Scroll secuestrado | R-03, §2.3 | E4 |
| A-35 Contraste | §5.6, R-12 | E1 (tokens) y E6 (verificación) |
| A-43 Una URL, sin EN | §3.1, R-05 | E2 |
| A-51 Contenido hardcodeado | R-04 | E2 |

Los hallazgos de severidad media y baja están referenciados en las tablas de las secciones 2 a 7 y en las tareas de cada etapa del roadmap.

---

## 9. Decisiones y supuestos a validar

**Decisiones tomadas:** D1–D4 (ver [AUDIT.md §9](AUDIT.md#9-decisiones)).

**Pendientes que bloquean contenido:** P1 (Quant), P2 (catálogo), P3 (Nosotros), P4 (tratamiento), P5 (oferta y WhatsApp). [ROADMAP.md](ROADMAP.md) indica en qué etapa se necesita cada uno.

**Supuestos de diseño propios** (no están en el manual; se presentan para tu aprobación junto con este documento):

| # | Supuesto | Sección |
|---|---|---|
| S1 | Escala tipográfica responsive con `clamp()` | §5.2 |
| S2 | Márgenes y columnas en tableta y móvil | §5.3 |
| S3 | Anillo de foco Tinta (no Coral) y bordes de campo en Pizarra | §5.6 |
| S4 | Atractor generado en el build en lugar de exportado | §5.5 |
| S5 | Animación opcional de trazado del atractor en el hero | §2.2 |
| S6 | Mapa del sitio con páginas por servicio, Nosotros y Contacto | §3.1 |
| S7 | Titulares candidatos del hero | §3.4 |
| S8 | Sección "Dónde aplicamos" con escenarios ilustrativos sin cifras (o su eliminación) | §3.3 |
