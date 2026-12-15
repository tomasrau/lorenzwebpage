# ROADMAP · Plan incremental del rediseño de lorenz.ar

**Versión:** 1.0 · **Fecha:** 15/12/2026 · **Estado:** para aprobación
**Base:** [AUDIT.md](AUDIT.md) (`A-xx`, `D1–D4`, `P1–P7`) · [REDESIGN.md](REDESIGN.md) (`R-xx`, `S1–S8`)

---

## 1. Reglas de ejecución

1. **Una etapa por vez, con aprobación explícita.** Ninguna etapa empieza sin tu aprobación por escrito de la anterior.
2. **Ramas:** E0 se publica en `main` (son correcciones que no mezclan identidades). E1 a E6 se desarrollan en la rama `redesign`, y cada etapa cierra con un *tag* (`redesign-e1`, `redesign-e2`, …) que se puede revisar con `npm run preview`. E7 integra `redesign` en `main` con un PR.
3. **Cada etapa entrega:**
   - Commits atómicos con mensajes que citan los `A-xx` y `R-xx` que atienden.
   - Una entrada en el [Registro de etapas](#7-registro-de-etapas): qué se hizo, evidencia y fecha de aprobación.
   - Los hallazgos de AUDIT cerrados, marcados en su tabla de cierre (se agrega en E6).
4. **Verificación mínima en cada etapa:**
   - `npm run build` sin errores.
   - Revisión visual en 375 / 768 / 1440 px.
   - Checklist §7 del manual sobre lo modificado.
   - Las herramientas de auditoría (Lighthouse, axe) se usan desde el navegador o con `npx` puntual, **sin agregarse a `package.json`** (R-13).
5. **Contenido:** ningún texto con cifras, clientes o casos se publica sin fuente verificada. Lo que falta se marca visiblemente como pendiente, nunca se completa con supuestos.
6. **Dependencias:** no se agregan. Se elimina GSAP (E4).

---

## 2. Vista general

| Etapa | Nombre | Rama | Esfuerzo relativo* | Depende de | Decisiones que necesita |
|---|---|---|---|---|---|
| **E0** | Línea base y correcciones rápidas | `main` | S | — | P8 |
| **E1** | Fundaciones de marca | `redesign` | M | E0 | S1, S2, S3 |
| **E2** | Contenido estructurado e i18n | `redesign` | M | E1 | — |
| **E3** | Componentes base | `redesign` | M | E1, E2 | S4, S5 |
| **E4** | Nueva arquitectura y páginas | `redesign` | L | E3 | S6, S8, P2 (provisorio) |
| **E5** | Contenido definitivo ES/EN | `redesign` | M | E2 (puede ir en paralelo con E3 y E4) | P1, P2, P3, P4, P5, S7 |
| **E6** | Calidad: accesibilidad, SEO y performance | `redesign` | M | E4, E5 | — |
| **E7** | Lanzamiento | `main` | S | E6 | Aprobación final |

\* S = pequeño, M = mediano, L = grande. Es una estimación relativa entre etapas, no un compromiso de horas.

```
E0 ──► E1 ──► E2 ──► E3 ──► E4 ──┐
               │                 ├──► E6 ──► E7
               └──► E5 ──────────┘
                    (contenido: arranca con las decisiones P1–P5)
```

---

## 3. Etapas

### E0 · Línea base y correcciones rápidas

| | |
|---|---|
| **Objetivo** | Medir el estado actual para tener contra qué comparar, y corregir en producción los errores objetivos que no dependen de la nueva identidad |
| **Alcance** | `main`: `public/`, `Layout.astro`, `Footer.astro`, `.gitignore`. Sin cambios visuales de diseño |
| **Hallazgos** | A-02 (parcial), A-19 (typo), A-41, A-53 · R-11 (parcial) |

**Tareas**
1. Correr Lighthouse (móvil y escritorio) y axe sobre `https://lorenz.ar/` y `/privacidad/`. Registrar los puntajes y las violaciones en una sección "Línea base" al final de [AUDIT.md](AUDIT.md).
2. Eliminar `public/favicon.svg` y reemplazar `public/favicon.ico` (los dos son el favicon por defecto de Astro). Si se aprueba P8, se usa el ícono nuevo de `Favicon_App`. Si no, el ícono vigente en producción.
3. Cambiar `property="twitter:*"` por `name="twitter:*"` en `Layout.astro:54-58`.
4. Corregir "transfromar" en `Footer.astro:16`.
5. Agregar a `.gitignore` los paquetes de marca de la raíz (`Lorenz_*.zip`, `Lorenz_Manual_de_Marca_v1.pdf`).

**Entregable:** commit en `main` desplegado y sección "Línea base" en AUDIT.md.

**Criterios de aceptación**
- [ ] `https://lorenz.ar/favicon.ico` deja de mostrar el logo de Astro.
- [ ] El validador de tarjetas o la vista previa al compartir lee las metaetiquetas `twitter:*`.
- [ ] `git status` no lista los ZIP ni el PDF.
- [ ] La línea base registrada incluye fecha, URL, dispositivo y puntajes.
- [ ] El diff solo toca los archivos del alcance.

**Dependencias:** ninguna. Decisión **P8** (ver §5).

---

### E1 · Fundaciones de marca

| | |
|---|---|
| **Objetivo** | Instalar el sistema de diseño del manual (tokens, tipografía, logos, favicons y OG) para que el sitio **actual** se vea ya con la paleta, la tipografía y el logo nuevos. Así se puede revisar la marca antes de tocar la estructura |
| **Alcance** | `src/styles/`, `public/brand/`, `src/assets/brand/`, `Layout.astro`, logos en `Navbar`, `Footer` y `privacidad` |
| **Hallazgos** | A-01, A-02, A-03, A-04, A-05, A-45, A-46, A-55, A-57 (parcial) · R-01, R-02, R-11 |

**Tareas**
1. Crear la rama `redesign` desde `main`.
2. Copiar `04_Tokens/web/lorenz.css` **sin cambios** a `src/styles/lorenz.css`. Crear `src/styles/theme.css` con el puente `@theme`, con primitivos y semánticos (REDESIGN §5.1).
3. **Repintado de transición:** reasignar los tokens `brand-*` existentes a valores del manual (`brand-accent` → Violeta, `brand-bg` → Papel, `brand-dark` → Tinta, etc.) para que todo el sitio actual tome la paleta nueva sin reescribir componentes. Se eliminan en E4.
4. Autoalojar Host Grotesk 400, 500 y 600 (WOFF2 de `03_Tipografia/web`), con `@font-face`, `preload` de 400 y 600 y `tabular-nums`. Eliminar el `@import` de Google Fonts y sus `preconnect`.
5. Copiar los assets usados con su origen anotado (`src/assets/brand/ORIGEN.md`): logos SVG (REDESIGN §5.4), el set de `Favicon_App` y la OG clara de 1200×630. Actualizar las referencias en `Layout.astro`.
6. Reemplazar los logos PNG anteriores en `Navbar` y `Footer` por los SVG maestros. Corregir el logo recompuesto en `privacidad.astro` (A-03).
7. Crear la página de especificación visual, que **solo se renderiza en `npm run dev`** (guardia `import.meta.env.DEV`): paleta, pares de contraste, escala tipográfica S1, retícula S2 y foco S3.

**Entregable:** *tag* `redesign-e1`. Vista previa del sitio actual con la identidad nueva y la página de especificación.

**Criterios de aceptación**
- [ ] `src/styles/lorenz.css` es idéntico byte a byte al del paquete (`diff` contra el ZIP).
- [ ] Los SVG de logo son idénticos a los maestros (o a las versiones aprobadas en P6).
- [ ] El build no tiene peticiones a `fonts.googleapis.com` ni a `fonts.gstatic.com`. El estilo computado del `body` es Host Grotesk.
- [ ] En el sitio no queda ningún rastro del logo tangram ni del slogan "INNOVATIONS".
- [ ] La especificación tipográfica coincide con el manual §4.1 en escritorio (comparación lado a lado).
- [ ] Aprobaste S1, S2 y S3.

**Dependencias:** E0. Decisión P6 (opcional: si no se resuelve, se usan los maestros).

---

### E2 · Contenido estructurado e i18n

| | |
|---|---|
| **Objetivo** | Separar el contenido del markup y montar el esqueleto bilingüe, **sin cambiar todavía los textos** (así el diff estructural queda separado del editorial) |
| **Alcance** | `astro.config.mjs` (i18n), `src/content/`, `src/i18n/`, componentes actuales (solo lectura de datos), `Layout.astro`, rutas `/en/`, `src/pages/sitemap.xml.ts` |
| **Hallazgos** | A-43, A-44 (parcial), A-51 · R-04, R-05, R-06, R-08 (parcial) |

**Tareas**
1. Configurar el i18n nativo de Astro: `defaultLocale: 'es'`, `locales: ['es','en']`, español sin prefijo.
2. Pasar los textos de interfaz a `src/i18n/es.ts` y crear `src/i18n/en.ts` con las mismas claves. En inglés, el valor es un marcador visible `[EN]` más el texto en español, para detectar en la revisión lo que falta traducir.
3. Crear Content Collections para servicios, pasos del método, problemas y escenarios, con los textos **actuales** en español.
4. Hacer que los componentes actuales lean de los datos, sin rediseñarlos.
5. Ajustar el layout: `lang` dinámico, `hreflang` recíproco más `x-default`, `og:locale`. Crear el `LanguageSwitch` mínimo.
6. Crear el endpoint `sitemap.xml` generado con alternativas por idioma y eliminar `public/sitemap.xml`.

**Entregable:** *tag* `redesign-e2`. Sitio en español idéntico en texto al de E1, rutas `/en/` navegables con marcadores e inventario de contenido (lista de claves y colecciones).

**Criterios de aceptación**
- [ ] El texto visible de `/` en español es **idéntico** al de E1. Se verifica con un diff del texto extraído de `dist/` antes y después.
- [ ] Los componentes no contienen textos literales visibles (revisión con `grep`; quedan excepciones justificadas).
- [ ] Cada página en español tiene su par en inglés y viceversa, con `hreflang` recíprocos.
- [ ] `sitemap.xml` lista las dos versiones con `xhtml:link` alternativos.

**Dependencias:** E1.

---

### E3 · Componentes base

| | |
|---|---|
| **Objetivo** | Construir el catálogo de componentes de REDESIGN §6 con los tokens, accesible desde el origen y validado en la página de especificación |
| **Alcance** | `src/components/ui/` (nuevos). Los componentes de sección actuales no se tocan todavía |
| **Hallazgos** | A-03, A-07, A-08, A-10, A-12, A-36, A-58, A-29, A-37, A-39, A-40, A-42, A-49 · R-07, R-08, R-12 |

**Tareas**
1. `Logo`, `Button`, `Label`, `Section` y `SectionHeader`, `Card` e `Icon` (Lucide copiado, trazo 1,75).
2. `Header` con `MobileMenu` (Escape, gestión del foco, `aria-expanded` y etiqueta dinámica), `Footer` y `LanguageSwitch` (página equivalente).
3. `ContactForm` bilingüe, reutilizando la lógica AJAX, el honeypot y el consentimiento de `Contact.astro`. Opciones generadas desde la colección de servicios, campo de idioma y estados con la paleta.
4. `Attractor`: generador en el build (σ = 10, ρ = 28, β = 8/3, proyección x–z), con recortes por breakpoint y animación opcional S5 que respeta `prefers-reduced-motion`.
5. Bloque SEO del layout: JSON-LD `ProfessionalService` y `WebSite` solo con datos documentados, más el resto de metadatos de R-08.
6. Sumar cada componente y sus variantes a la página de especificación.

**Entregable:** *tag* `redesign-e3`. Catálogo navegable en la página de especificación.

**Criterios de aceptación**
- [ ] Los componentes nuevos no tienen hex ni valores arbitrarios fuera de los tokens (`grep` sobre `src/components/ui/`).
- [ ] El menú se opera completo con teclado y el foco es visible en todos los controles interactivos (S3).
- [ ] El SVG del atractor pesa menos de 20 KB, aprobaste su superposición con la plantilla del manual p. 50 (S4) y la animación (S5).
- [ ] El formulario envía con éxito una prueba real en ES y otra en EN a info@lorenz.ar.
- [ ] El JSON-LD valida sin errores en el validador de schema.org.

**Dependencias:** E1 y E2. Decisiones S4 y S5.

---

### E4 · Nueva arquitectura y páginas

| | |
|---|---|
| **Objetivo** | Reemplazar la one-page por la arquitectura de REDESIGN §3, con los componentes de E3 y el contenido disponible |
| **Alcance** | `src/pages/` (ES y EN), eliminación de las secciones anteriores, de GSAP y de los assets anteriores |
| **Hallazgos** | A-06, A-11, A-13, A-17 (estructura), A-20, A-21 (estructura), A-25, A-26, A-27, A-30, A-32, A-33, A-34, A-38, A-44, A-47, A-48, A-50, A-52, A-56 · R-03, R-09, R-10 |

**Tareas**
1. Inicio con las 7 secciones de REDESIGN §3.3 y hero estático con el atractor.
2. Índice de servicios y **plantilla de servicio** generada desde la colección. Las líneas provisorias salen de REDESIGN §3.1. Quant queda con el contenido marcado como pendiente de P1.
3. `Nosotros` con la foto del equipo (`<Picture>`). El texto queda marcado como pendiente de P3.
4. `Contacto`, `Privacidad` (con la nueva piel) y `404`.
5. Eliminar `Hero`, `ConsultingValue`, `Problem`, `ValueProp`, `Trust`, `UseCases` y `Services` anteriores. Eliminar el *reveal* global y el tema por scroll del layout (A-30), los tokens `brand-*`, los logos PNG anteriores y los `favicon` sobrantes (A-56).
6. Quitar `gsap` de `package.json` y actualizar `package-lock.json`.
7. Decidir el botón flotante de WhatsApp según P5. Por defecto, queda fuera hasta que lo confirmes.

**Entregable:** *tag* `redesign-e4`. Sitio completo navegable en ES con los textos disponibles y EN con marcadores.

**Criterios de aceptación**
- [ ] No hay secuestro del scroll: el contenido de la sección 1 es visible tras un desplazamiento menor a una pantalla.
- [ ] `package.json` no incluye `gsap`. El JS total enviado es solo el del menú y el formulario (objetivo: < 5 KB gzip).
- [ ] En `src/` no quedan cifras de negocio ficticias ni tableros con datos (A-11). Los escenarios no tienen métricas (A-17).
- [ ] Se cumplen los ítems 1 a 4 del checklist §7 del manual en todas las páginas.
- [ ] Aprobaste S6 y S8.

**Dependencias:** E3. P2 se necesita para fijar qué páginas de servicio existen. Sin P2 se construyen las líneas provisorias.

---

### E5 · Contenido definitivo ES/EN

| | |
|---|---|
| **Objetivo** | Reescribir el contenido según el posicionamiento D1 y los lineamientos de REDESIGN §3.4, definir la línea Quant y producir la versión en inglés validada |
| **Alcance** | Solo archivos de contenido (`src/content/`, `src/i18n/`). No toca componentes |
| **Hallazgos** | A-15, A-16, A-17, A-18, A-19, A-21, A-22, A-23, A-24, A-31 |

**Tareas**
1. Sesión de definición con vos (con un cuestionario previo) para resolver P1 (Quant: problema que resuelve, entregables, para quién), P2 (catálogo), P3 (Nosotros), P4 (tratamiento) y P5 (oferta y canales).
2. Redactar en español: hero (elegir o ajustar S7), problema, enfoque, cada línea de servicio, escenarios ilustrativos, Nosotros y microcopy del formulario.
3. Traducir y adaptar al inglés de EE. UU. con formatos `en-US`.
4. Revisión editorial contra §5.6 del manual: sin superlativos, una idea por frase, dato primero.
5. Validación final tuya, **texto por texto**, en los dos idiomas.

**Entregable:** *tag* `redesign-e5`. Archivos de contenido finales y aprobación por escrito.

**Criterios de aceptación**
- [ ] No queda ninguna cifra, porcentaje, cliente ni caso sin fuente. Se revisa cada dígito y cada `%` del contenido.
- [ ] El tratamiento es uno solo en todo el español (P4). No hay marcadores `[EN]` ni "pendiente".
- [ ] Cada línea de servicio aprobada tiene su página en ES y en EN.
- [ ] Se cumplen los ítems 5 y 6 del checklist §7 del manual.

**Dependencias:** E2 (estructura de contenido). Decisiones P1 a P5 y S7. Puede avanzar en paralelo con E3 y E4.

---

### E6 · Calidad: accesibilidad, SEO y performance

| | |
|---|---|
| **Objetivo** | Verificar el sitio completo contra WCAG 2.1 AA, las buenas prácticas de SEO técnico y los presupuestos de performance, y cerrar formalmente los hallazgos de AUDIT |
| **Alcance** | Todo el sitio, en los dos idiomas |
| **Hallazgos** | A-35 a A-50 (verificación), cierre de todos los `A-xx` |

**Tareas**
1. Lighthouse y axe en móvil y escritorio, para cada plantilla de página y en los dos idiomas.
2. Recorrido completo con teclado y prueba con VoiceOver (macOS e iOS).
3. Verificación de contrastes reales en pantalla contra REDESIGN §5.6.
4. Matriz responsive: 375, 768, 1024, 1440 y 1920 px, en Safari, Chrome y Firefox.
5. SEO: `hreflang` recíprocos, canonical, sitemap, robots, JSON-LD y vista previa de OG (LinkedIn Post Inspector y el depurador de Meta).
6. Enlaces rotos y estado 404.
7. Agregar a AUDIT.md una **tabla de cierre**: `A-xx | estado (cerrado / aceptado / diferido) | evidencia | etapa`.

**Entregable:** *tag* `redesign-e6`. Informe de QA y tabla de cierre en AUDIT.md.

**Criterios de aceptación** (objetivos propuestos, a confirmar en la aprobación)
- [ ] Lighthouse: accesibilidad ≥ 95, SEO ≥ 95, buenas prácticas ≥ 95 y rendimiento móvil ≥ 90, en todas las plantillas.
- [ ] axe: 0 violaciones críticas o serias.
- [ ] Todos los `A-xx` de severidad alta están cerrados. Los medios y bajos están cerrados o diferidos con justificación.
- [ ] Mejora frente a la línea base de E0 en cada métrica de Lighthouse.

**Dependencias:** E4 y E5.

---

### E7 · Lanzamiento

| | |
|---|---|
| **Objetivo** | Publicar el sitio rediseñado en `lorenz.ar` de forma controlada y reversible |
| **Alcance** | Merge `redesign` → `main`, despliegue y verificación en producción |
| **Hallazgos** | A-29 (activación del formulario), A-54 · R-14 |

**Tareas**
1. Verificar la activación de FormSubmit (A-29).
2. Actualizar el README (R-14): sistema de marca, contenido e i18n, cómo agregar un servicio y cómo correr la verificación.
3. Abrir el PR `redesign` → `main` con el resumen de las etapas y los enlaces a la tabla de cierre. Hacés la revisión final.
4. Merge, despliegue automático y verificación en producción: las dos versiones, favicon, OG, sitemap, formulario (envío real) y 404.
5. Refrescar la caché de OG en LinkedIn y Meta.
6. **Plan de vuelta atrás:** `git revert` del commit de merge, que vuelve a desplegar el sitio anterior automáticamente.

**Entregable:** sitio en producción y registro de lanzamiento.

**Criterios de aceptación**
- [ ] `https://lorenz.ar/` y `https://lorenz.ar/en/` sirven la versión nueva por HTTPS.
- [ ] El formulario entrega en info@lorenz.ar desde los dos idiomas.
- [ ] Los checks de E6 se repiten en producción sin regresiones.
- [ ] Diste tu aprobación explícita del lanzamiento.

**Dependencias:** E6 y tu aprobación final.

---

## 4. Fuera de alcance (posibles etapas posteriores)

| Iniciativa | Condición para activarla |
|---|---|
| Analítica respetuosa de la privacidad | Resolver P7 |
| Casos reales con cifras verificables (y componentes KPI y gráfico según §5.3 del manual) | Que existan casos con autorización del cliente y fuente |
| Modo oscuro seleccionable | Pedido explícito (los tokens ya quedan listos en E1) |
| Sesión de fotos con luz natural | Decisión de inversión |
| Imagen OG por idioma o por servicio | Después del lanzamiento, según el uso en redes |

---

## 5. Calendario de decisiones

| ID | Decisión | Se necesita antes de | Origen |
|---|---|---|---|
| ~~P8~~ | ~~Favicon nuevo antes del lanzamiento~~ (resuelta en D5: no es prioritario; se eliminan los de Astro sin favicon de transición) | E0, tarea 2 | ROADMAP |
| S1–S3 | Escala responsive, retícula, foco y bordes de campos | Cierre de E1 | REDESIGN §5 |
| P6 | Logos SVG optimizados frente a maestros | E1 (opcional) | AUDIT §9 |
| S4, S5 | Atractor generado y animación | Cierre de E3 | REDESIGN §5.5, §2.2 |
| P2 | Catálogo de servicios (provisorio) | Inicio de E4 | AUDIT §9 |
| S6, S8 | Mapa del sitio y escenarios | Cierre de E4 | REDESIGN §3 |
| P1, P3, P4, P5, S7 | Quant, Nosotros, tratamiento, oferta y canales, titular | E5, tarea 1 | AUDIT §9, REDESIGN §3.4 |
| P7 | Analítica | Después del lanzamiento | AUDIT §9 |

---

## 6. Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| La definición de Quant (P1) se demora | E5 y el lanzamiento se atrasan | La plantilla de servicio no depende del contenido. Opción: lanzar sin la página de Quant, con tu aprobación |
| Sin analítica no se puede medir la conversión | Éxito evaluado solo cualitativamente | Línea base técnica en E0. P7 queda para después del lanzamiento |
| Las versiones ES y EN se desincronizan con el tiempo | Contenido inconsistente | Mismas claves por idioma (E2), con verificación en el build de que existen todas las claves |
| El peso de los SVG maestros (A-49) | Rendimiento | Archivo externo cacheado y P6 |
| FormSubmit sin activar o caído | Se pierden solicitudes | Prueba real en E3 y E7, y mensaje de error con email alternativo (ya existe) |

---

## 7. Registro de etapas

| Etapa | Fecha | Tag / commit | Evidencia | Aprobación |
|---|---|---|---|---|
| Diagnóstico (AUDIT, REDESIGN, ROADMAP) | 15/12/2026 | — | Estos tres documentos | Aprobado el 15/12/2026 |
| E0 | 15/12/2026 | ver `git log` | Línea base en AUDIT §10. Se eliminaron `favicon.svg` y `favicon.ico` (de Astro), `twitter:*` pasa a `name` y se ignoran los paquetes de marca. El typo ya estaba corregido en `origin/main` (`6682acc`), así que se integró por rebase. `npm run build` OK | Aprobado el 15/12/2026 |
| E1 | | | | |
| E2 | | | | |
| E3 | | | | |
| E4 | | | | |
| E5 | | | | |
| E6 | | | | |
| E7 | | | | |
