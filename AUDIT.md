# AUDIT · Diagnóstico integral de lorenz.ar

**Versión:** 1.0 · **Fecha:** 15/12/2026 · **Estado:** para aprobación
**Documentos relacionados:** [REDESIGN.md](REDESIGN.md) (propuesta) · [ROADMAP.md](ROADMAP.md) (plan de desarrollo)

Cada hallazgo tiene un ID `A-xx` (A-58 se agregó con la línea base de E0), que [REDESIGN.md](REDESIGN.md) y [ROADMAP.md](ROADMAP.md) usan para la trazabilidad.

---

## 1. Resumen ejecutivo

El sitio actual es técnicamente sano: Astro estático, despliegue automatizado y una sola dependencia de runtime (GSAP). Su código también es legible. El problema no es tecnológico. El sitio **comunica otra marca y otro negocio**:

1. **Identidad visual anterior.** Logo tangram multicolor con el slogan "…ANALYTICS INNOVATIONS", tipografías Inter e Instrument Sans, una paleta propia y una estética oscura con degradés, *glow* y vidrio esmerilado. El manual v1.0 define otra cosa: órbita LR monocroma, Host Grotesk, Papel y Tinta con un único acento Violeta, modo claro por defecto y ningún efecto. El sitio no cumple 6 de los 7 puntos del checklist del manual (§7 de este documento).
2. **Otro posicionamiento.** El sitio le habla a "pymes" con automatización y low-code (Make, Zapier, AppSheet). El manual define una consultora de BI y transformación digital para Argentina y EE. UU., con foco en la industria financiera y el mercado de capitales. Quantitative Research no aparece en ningún lugar del sitio.
3. **Datos no reales.** Los cuatro casos de uso muestran métricas ilustrativas (+14 %, 99,8 %, 25 h, 95 %), y el hero muestra un tablero con cifras ficticias sin rótulo. Para una consultora cuya promesa es el rigor analítico, este es el riesgo reputacional más alto.
4. **Fricción de experiencia.** El hero ocupa 360 % de la altura de pantalla con *scroll* secuestrado. Hay 9 secciones con mensajes repetidos, problemas de contraste que no cumplen WCAG AA y contenido hardcodeado que impide la versión en inglés decidida para el lanzamiento.

**Lo reutilizable:** el stack, el pipeline de despliegue, la estructura por componentes, el formulario (honeypot, consentimiento, política de privacidad), la metodología en cinco etapas y el material de marca completo y listo para web: tokens, WOFF2, SVG y OG.

| Severidad | Cantidad |
|---|---|
| Alta | 12 |
| Media | 25 |
| Baja | 21 |
| **Total** | **58** |

---

## 2. Alcance, metodología y fuentes

**Alcance:** repositorio completo, sitio en producción (`https://lorenz.ar`, verificado el 15/12/2026: responde el mismo `<title>` que `main` y tiene `last-modified` del 08/06/2026) y material de marca entregado.

**Método:**
- Lectura completa de los 16 archivos fuente (`src/`, 1.750 líneas), configuración, *workflow* de CI y `public/`.
- Lectura del manual (PDF, 53 páginas), de la guía en texto `06_Guia_para_IA/Guia_de_marca_Lorenz.md`, de los tokens (`lorenz.css`, `tailwind.preset.js`, `lorenz.tokens.json`) y del inventario de los dos ZIP. Se leyó sin descomprimir en el repo.
- Contrastes calculados con la fórmula de luminancia relativa de WCAG 2.1.
- Pesos medidos sobre el build local existente en `dist/` (06/06/2026, coincide con el último commit `f6582bc`), en crudo y con gzip -9.

**Clasificación de cada hallazgo:**
- **Tipo:** *Objetivo*, verificable contra una norma (manual de marca, WCAG 2.1, especificación HTML/OG, medición). *Subjetivo*, criterio de diseño o de negocio, argumentado pero discutible.
- **Severidad:** *Alta* bloquea la coherencia de marca, la credibilidad o el cumplimiento. *Media* degrada la experiencia o el mantenimiento. *Baja* es una mejora.

**Limitaciones:**
- No se ejecutaron Lighthouse ni axe en un navegador. La primera tarea de [ROADMAP.md](ROADMAP.md) (E0) es medir la línea base para comparar después.
- No hay analítica instalada, así que no existen datos de comportamiento ni de conversión.
- No se verificó si la activación de FormSubmit descripta en el README se completó.

---

## 3. Relevamiento técnico

| Aspecto | Estado actual | Evidencia |
|---|---|---|
| Framework | Astro ^6.4.4, salida estática | `package.json`, `astro.config.mjs` |
| Estilos | Tailwind CSS ^4.3 vía `@tailwindcss/vite`, tokens propios en `@theme` | `src/styles/global.css:5-26` |
| JS de runtime | GSAP ^3.15 + ScrollTrigger (solo en el hero). El resto son scripts inline sin dependencias | `Hero.astro:142-145` |
| Lenguaje | TypeScript (`astro/tsconfigs/strict`) | `tsconfig.json` |
| Despliegue | GitHub Actions → GitHub Pages en cada push a `main`. Node 22, `npm ci`, `npm run build` | `.github/workflows/deploy.yml` |
| Dominio | `lorenz.ar` | `public/CNAME` |
| Formulario | FormSubmit (AJAX) → info@lorenz.ar, con honeypot `_honey` y consentimiento obligatorio | `Contact.astro:68-127` |
| Otros canales | WhatsApp flotante (`wa.me`) y `mailto:` | `WhatsAppButton.astro:2`, `Footer.astro` |
| Páginas | `/` (one-page con 9 secciones) y `/privacidad/` | `src/pages/` |
| SEO base | `title`, `description`, `canonical`, OG y Twitter en el layout. `robots.txt` y `sitemap.xml` estáticos | `Layout.astro`, `public/` |
| Documentación | Solo `README.md` (instalación con conda, comandos, deploy, estructura) | `README.md` |
| Historia | 14 commits, todos del 05 y 06/06/2026 | `git log` |
| Tests / lint | No hay | — |
| Analítica | No hay | — |

**Arquitectura:** un layout (`Layout.astro`), 12 componentes de sección ensamblados en `index.astro` y una página legal. El contenido está **escrito dentro del markup** (no hay *content collections* ni archivos de datos), con bloques copiados y pegados (6 tarjetas de servicio, 5 pasos de metodología, 4 paneles de casos).

---

## 4. Inventario de componentes

| Componente | Función | Líneas | Reutilizable en el rediseño |
|---|---|---|---|
| `Layout.astro` | `<head>` SEO/OG, *reveal* global, tema por scroll | 103 | **Sí**, como base: se le agregan i18n, `hreflang`, JSON-LD y fuentes locales. Se quita el tema por scroll |
| `Navbar.astro` | Header fijo, cambio claro/oscuro, menú móvil | 102 | **Parcial**: la lógica del menú sirve. Se quitan el vidrio esmerilado y el cambio de tema |
| `Hero.astro` | Secuencia GSAP de 360vh con tablero 3D | 221 | **No**. Se reemplaza (ver A-27, A-11) |
| `ConsultingValue.astro` | "Enfoque": problemas, valor y resultados (oscuro) | 111 | **Contenido parcial**: la tesis "la tecnología es el medio" |
| `Problem.astro` | 4 problemas de mercado | 48 | **Contenido sí**, fusionado con ConsultingValue (A-20) |
| `ValueProp.astro` | 3 capacidades + diagrama de red | 81 | **Contenido parcial**. El diagrama no (A-13) |
| `Services.astro` | 6 servicios | 153 | **Estructura sí** (grilla de tarjetas). El contenido se redefine (D1) |
| `UseCases.astro` | 4 casos en pestañas | 242 | **Patrón sí** (pestañas, rehechas accesibles). El contenido no (A-17) |
| `Methodology.astro` | 5 etapas con entregables | 102 | **Sí**: es el contenido más sólido y concreto del sitio |
| `Trust.astro` | Pilares de confianza + herramientas | 97 | **Contenido parcial**: propiedad de los datos, autonomía y documentación |
| `Contact.astro` | Formulario + datos de contacto | 184 | **Sí** (lógica AJAX, honeypot, consentimiento), con nueva piel y copy |
| `WhatsAppButton.astro` | Acceso flotante | 36 | **Sí**, a confirmar en la propuesta |
| `Footer.astro` | Pie institucional | 56 | **Estructura sí** |
| `privacidad.astro` | Política de privacidad | 63 | **Texto sí** (con su traducción) |

---

## 5. Material de marca analizado

| Paquete | Contenido relevante para web | Observación |
|---|---|---|
| `Lorenz_Manual_de_Marca_v1.pdf` (53 p.) | Fuente de verdad. La p. 50 trae una **plantilla de portada web** | Idéntico byte a byte a la copia dentro del ZIP |
| `Lorenz_Design_System_v1.zip` | `01_Logos/SVG` (24 versiones), `Favicon_App` (ico, apple-touch, 16–1024 px), `03_Tipografia/web` (12 WOFF2), `04_Tokens/web/lorenz.css` (variables `--lz-*` claro y oscuro), `tailwind.preset.js`, `lorenz.tokens.json` (W3C), `05_Aplicaciones/*/lorenz_web_portada`, guía en texto | El preset de Tailwind está en **formato v3** (`module.exports`), incompatible tal cual con Tailwind 4 (CSS-first). Ver A-57 |
| `Lorenz_Redes_Sociales.zip` | **Imagen OG 1200×630** en claro y oscuro, avatares y portadas | Reemplaza `public/og-image.png` sin trabajo de diseño adicional |

**Reglas del manual con impacto directo en la web** (referencia rápida, la fuente es el manual):
- **Color:** Papel `#F4F2ED` de fondo, Blanco para superficies, Tinta `#16141F` para texto, Violeta `#5A3FE6` como acento único (Violeta claro `#8B78FF` en modo oscuro). Coral, Ámbar y Magenta se usan **solo en datos**. Proporción: Papel 55 %, Blanco 20 %, Tinta 18 %, neutros 5 %, Violeta 2 %.
- **Tipografía:** Host Grotesk única. Títulos en 600 con espaciado de −1 % a −3 %, texto en 400 17/26, etiquetas en 500 13 px +9 % en mayúsculas, todo alineado a la izquierda y como máximo dos pesos por pieza.
- **Sistema:** grilla de 12 columnas, espaciado en múltiplos de 8, radios 0/4/8/píldora, **sin sombras ni degradés**. La jerarquía se construye con superficie y filetes. El atractor en líneas de 1 px y en un neutro es la única textura.
- **Contenido:** dato primero, sin superlativos, **no inventar** clientes, cifras ni casos, y cifras con formato regional, signo, unidad y fuente.

---

## 6. Hallazgos por eje

### 6.1 Identidad visual frente al manual

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-01 | El logo es el **anterior**: tangram multicolor con el slogan "TECHNOLOGY & ANALYTICS **INNOVATIONS**". El manual define la órbita LR monocroma y "…**SOLUTIONS**" | `src/media/logos/*.png`, `Navbar.astro:2-3`, `Footer.astro:2,14` | Objetivo | Alta |
| A-02 | `favicon.svg` y `favicon.ico` son el **favicon por defecto de Astro**. Los PNG que el layout sí referencia (`lorenz-favicon.png`, `favicon-32.png`, `apple-touch-icon.png`) muestran el tangram anterior. Los navegadores piden `/favicon.ico` por defecto | `public/favicon.svg` (trazado del logo de Astro), `Layout.astro:22-24` | Objetivo | Alta |
| A-03 | La página de privacidad **recompone el logo** con un favicon PNG y el texto vivo "Lorenz" (manual §2.3: "no recomponer el logo con texto vivo") | `privacidad.astro:13-17` | Objetivo | Media |
| A-04 | La tipografía es Inter (cuerpo) e Instrument Sans (títulos), cargadas desde Google Fonts. El manual exige solo Host Grotesk, provista en WOFF2 | `global.css:1,7-8` | Objetivo | Alta |
| A-05 | La paleta es propia y no la del manual: acento `#5e17eb` (manual `#5A3FE6`), secundario `#ff5733` usado como color de marca (Coral es solo para datos), fondo `#f6f6f3` (Papel `#F4F2ED`) y oscuro `#111113` (Tinta `#16141F`). Además hay hex sueltos (`#0e0a18`, `#101012`, `#080a0d`, `#f0f0ed`) y colores de Tailwind fuera de paleta (`slate-*`, `green-*`, `red-*`) | `global.css:11-23`, `ValueProp.astro:20`, `Contact.astro:132-141`, `Footer.astro:10-52` | Objetivo | Alta |
| A-06 | La experiencia es **oscura de entrada**: hero, Enfoque, tarjetas de ValueProp y footer usan fondo casi negro, y el fondo del `body` cambia de color con el scroll. El manual pide modo claro por defecto (Papel 55 %, Tinta 18 %) | `Hero.astro:5`, `ConsultingValue.astro:5`, `Layout.astro:91-96`, `global.css:38-40` | Objetivo | Media |
| A-07 | Hay **efectos prohibidos** por el manual §5.1: degradés (`hero-shade`, paneles del tablero, área del gráfico), sombras (`drop-shadow`, `shadow-2xl`, `box-shadow` con *glow*), desenfoques (`blur-3xl`, `blur-[140px]`, `backdrop-filter`) y perspectiva 3D | `Hero.astro:103-110`, `ConsultingValue.astro:8`, `ValueProp.astro:21,64`, `Navbar.astro:33,49` | Objetivo | Media |
| A-08 | Los radios de 12 a 32 px (`rounded-xl`, `rounded-2xl`, `rounded-[2rem]`) contradicen el manual, que admite 0, 4 px (tarjetas), 8 px (controles) y píldora (botones) | `Problem.astro:16`, `ValueProp.astro:19`, `ConsultingValue.astro:29`, `Services.astro:21` | Objetivo | Baja |
| A-09 | La tipografía no sigue la escala. El H1 tiene *tracking* −0,08 em e interlineado 0,87, y los H2 llegan a −0,055 / −0,06 em (manual: −1 % a −3 %, interlineado 1,1–1,2). Hay títulos en **700** (manual: 600) en Services, Methodology, UseCases, Trust, Contact y privacidad. Algunos títulos están centrados (manual: siempre a la izquierda) | `Hero.astro:16`, `Problem.astro:7-8`, `ConsultingValue.astro:14`, `Services.astro:10,22` | Objetivo | Media |
| A-10 | Las etiquetas usan 10–11 px con *tracking* 0,16–0,2 em y monoespaciada (`font-mono`). El manual define 13 px, peso 500 y +9 % | `Hero.astro:11,95`, `ConsultingValue.astro:30,52`, `Problem.astro:17` | Objetivo | Baja |
| A-11 | El **tablero del hero tiene cifras ficticias** ("$ 24.8 M", "EBITDA $ 8.4 M") sin rótulo "datos de ejemplo". Usa flechas ▲ en lugar de signo, formato inglés (`24.8`, `12.5%`) en un sitio en español, series azul y gris ajenas a la paleta y área con degradé. Incumple el manual §1, §4.3 y §5.3 | `Hero.astro:51-54,60-90` | Objetivo | Alta |
| A-12 | Los íconos son mixtos: trazo 2 px, check circular **relleno** y ninguna biblioteca consistente. El manual pide línea de 1,75 px en grilla de 24, sin rellenos (compatible con Lucide) | `UseCases.astro` (SVG check repetido 8 veces), `Trust.astro:42-85`, `Contact.astro:24-58` | Objetivo | Baja |
| A-13 | Hay imágenes contrarias al manual §5.5. El diagrama de **"red" con nodo luminoso** cae en "redes luminosas", que el manual prohíbe. La foto del hero pasa por filtros de saturación y brillo, y el manual pide luz natural, sin filtros | `ValueProp.astro:28-37,64`, `Hero.astro:103` | Objetivo | Media |
| A-14 | El botón de WhatsApp usa verde `#25D366`, fuera de paleta. Es un color de reconocimiento de terceros, así que la decisión es de criterio | `WhatsAppButton.astro:11` | Subjetivo | Baja |

### 6.2 Contenido, propuesta de valor y posicionamiento

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-15 | **El posicionamiento no coincide con el manual.** El sitio dice "tecnología financiera… para pymes que necesitan transformar sus decisiones" y su oferta se apoya en low-code y automatización. El manual dice "consultora de BI y transformación tecnológica y digital para empresas de Argentina y EE. UU.… foco en la industria financiera y el mercado de capitales… PyMEs y empresarios con cierta madurez registral y tecnológica" (p. 5) | `Layout.astro:16-17`, `Footer.astro:16`, `Services.astro:13` | Objetivo | Alta |
| A-16 | **Quantitative Research no aparece** en ningún lugar del sitio, aunque es parte de la definición del negocio (brief y decisión D1) | Búsqueda en `src/` sin resultados | Objetivo | Alta |
| A-17 | **Los casos de uso tienen métricas no reales** (confirmado: son ilustrativos): "+14 % margen", "Reducción a 0 en desvíos críticos", "25 horas mensuales ahorradas", "99.8 % de precisión", "Fidelización del 95 %", "50+ profesionales". El rótulo "Ejemplo de aplicación" no alcanza, porque las cifras se leen como resultados. El manual prohíbe inventar casos o cifras | `UseCases.astro:43-170` (cifras en 62, 66, 96, 100, 168) | Objetivo | Alta |
| A-18 | Hay **afirmaciones absolutas o no verificables** y superlativos, que el manual §5.6 descarta: "garantizamos la consistencia formal y matemática", "Tecnología de primer nivel", "No somos programadores que no entienden de negocios", "con base científica", "Dashboards… en tiempo real" | `Trust.astro:17,22,76`, `Services.astro:24,46` | Subjetivo | Media |
| A-19 | **El tratamiento es inconsistente**: tuteo ("Inicia", "Completa", "Cuéntanos", "Explora") mezclado con voseo ("necesitás", "Intentá", "Podés"). Hay un error de tipeo: "transfromar" (ya estaba corregido en producción por el commit `6682acc`; el repo local estaba atrasado al auditar) | `Contact.astro:14,17,117`, `UseCases.astro:14`, `ValueProp.astro:11`, `Contact.astro:141`, `privacidad.astro:51`, `Footer.astro:16` | Objetivo | Media |
| A-20 | **El mensaje se repite.** Los mismos tres problemas (información dispersa, reportes tardíos, procesos manuales) aparecen en "Enfoque" y en "El problema de mercado". "Capacidades integradas", "Servicios" y "Estándar institucional" se solapan | `ConsultingValue.astro:35-47`, `Problem.astro:15-46`, `ValueProp.astro`, `Services.astro`, `Trust.astro` | Subjetivo | Media |
| A-21 | **El titular del hero es genérico.** "Claridad para dirigir el futuro." no dice qué hace Lorenz, para quién ni dónde. Ese titular serviría para casi cualquier consultora | `Hero.astro:16-18` | Subjetivo | Media |
| A-22 | La oferta se explica por **herramientas** (Make, Zapier, n8n, AppSheet, Looker Studio) más que por resultados de negocio. Eso posiciona a Lorenz como implementador, no como consultora premium (atributo 2 del manual) | `Services.astro:66-75,110-119`, `Trust.astro:23-31` | Subjetivo | Baja |
| A-23 | **No hay información institucional**: ni quiénes son, ni equipo, ni ubicación, ni mercados. La plantilla web del manual (p. 50) prevé "Nosotros" en la navegación | `index.astro` | Objetivo | Media |
| A-24 | Los servicios tienen **nombres y cantidades distintos** según el lugar: 6 en Servicios, 5 más "Otro" en el formulario (falta Analytics Estratégico) y 4 en el footer | `Services.astro`, `Contact.astro:104-111`, `Footer.astro:34-41` | Objetivo | Baja |

### 6.3 Arquitectura de información y navegación

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-25 | Hay una sola URL con **9 secciones**. La navegación expone 5 anclas ("Enfoque", "Soluciones", "Servicios", "Método", "Casos"), y "Soluciones" frente a "Servicios" es ambiguo para el usuario. "Problema", "Confianza" y "Contacto" no tienen entrada (Contacto solo existe como CTA) | `index.astro:20-31`, `Navbar.astro:13-19` | Subjetivo | Media |
| A-26 | El orden narrativo dice "Enfoque" (valor) antes que "Problema" y presenta los problemas dos veces antes de la oferta. Los casos aparecen después de los servicios pero no se conectan con ellos | `index.astro:21-30` | Subjetivo | Baja |

### 6.4 UX/UI y conversión

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-27 | **El hero secuestra el scroll.** Mide 360vh en escritorio y 285vh en móvil. El mensaje principal se desvanece en el primer 18 % del recorrido y el usuario tiene que desplazar unas 2,6 pantallas de animación para llegar a la segunda sección. La instrucción "Scroll para explorar" confirma la fricción | `Hero.astro:5,95,129,149-185` | Objetivo (medida) / Subjetivo (impacto) | Alta |
| A-28 | **Los canales de contacto no tienen jerarquía.** Formulario, WhatsApp flotante y `mailto:` compiten entre sí. La fortaleza es que el CTA "Solicitar diagnóstico" es consistente en todo el sitio | `Navbar.astro:21`, `Hero.astro:21`, `WhatsAppButton.astro` | Subjetivo | Baja |
| A-29 | El formulario tiene 5 campos, un *select* y el consentimiento. El *select* no refleja la oferta (A-24), los mensajes de éxito y error usan verdes y rojos fuera de paleta, y la dependencia de FormSubmit exige una activación manual cuyo estado no consta | `Contact.astro:68-141`, `README.md` (§Formulario) | Objetivo | Media |
| A-30 | Hay **ruido de movimiento**: *reveal* en todos los h2, h3, artículos y tarjetas, más una transición de color de fondo del `body` en cada sección. Compite con la sobriedad que pide el manual ("mucho aire, la calma de quien tiene los datos ordenados") | `Layout.astro:66-99`, `global.css:38-40` | Subjetivo | Baja |
| A-31 | La oferta de "diagnóstico sin costo de 30 minutos" es la única definición comercial del sitio, y su vigencia no está documentada fuera de él | `Contact.astro:17` | — (a confirmar) | Baja |

### 6.5 Responsive

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-32 | En móvil, el tablero del hero se reduce a textos de `clamp(3px…9px)`: queda ilegible y no aporta información, solo decoración | `Hero.astro:110-125,134` | Objetivo | Media |
| A-33 | Las pestañas de casos se desplazan horizontalmente con la barra **oculta** (`scrollbar-none`) y sin indicador, así que en móvil no se descubren las pestañas fuera de pantalla | `UseCases.astro:20,186-192` | Subjetivo | Baja |
| A-34 | Las timelines GSAP se eligen una sola vez al cargar (`matchMedia(...).matches`, sin *listener*). Si se rota el dispositivo o se cambia el ancho cruzando 900 px, la animación queda en el modo equivocado. Los commits "Fix mobile" y "Fix mobile/desktop" muestran fragilidad en esa zona | `Hero.astro:147-150`, `git log` | Objetivo | Baja |

### 6.6 Accesibilidad (WCAG 2.1 AA)

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-35 | **Hay contraste insuficiente en texto** (mínimo AA 4,5:1). Valores calculados: blanco al 30 % sobre `#101012` da **2,67:1**, al 35 % **3,22:1** y al 40 % **3,84:1**. El acento `#5e17eb` sobre fondo oscuro da **2,53:1** (etiquetas "Nuestro enfoque", "Valor agregado", "01", "Integración de datos E2E"). `brand-muted` sobre `brand-bg` da **4,29:1** y `slate-500` sobre el footer **3,96:1** | `ConsultingValue.astro:13,22,30,37-46,52,70-80`, `ValueProp.astro:23`, `Footer.astro:46` | Objetivo | Alta |
| A-36 | Hay textos de 10 a 12 px en etiquetas, navegación y copyright. Cumplen AA en contraste en varios casos, pero quedan por debajo del mínimo del manual (13 px para etiquetas) | `Hero.astro:11,95`, `Navbar.astro:47`, `ConsultingValue.astro:30,52` | Objetivo | Media |
| A-37 | Las pestañas no implementan el patrón ARIA: faltan `role="tablist"`, `tab` y `tabpanel`, `aria-selected`, `aria-controls` y navegación con flechas. Un lector de pantalla las anuncia como botones sueltos sin estado | `UseCases.astro:21-32,197-241` | Objetivo | Media |
| A-38 | El tablero decorativo del hero **no está oculto** a tecnologías asistivas (solo sus SVG tienen `aria-hidden`), así que un lector de pantalla lee cifras ficticias como contenido | `Hero.astro:28-91` | Objetivo | Media |
| A-39 | El menú móvil no se cierra con Escape, no gestiona el foco y conserva `aria-label="Abrir menú"` cuando está abierto | `Navbar.astro:23,61-101` | Objetivo | Baja |
| A-40 | No hay enlace "Saltar al contenido" | `Layout.astro` | Objetivo | Baja |
| A-58 | El orden de los encabezados es inválido: hay `h4` sin un `h3` previo (contacto y herramientas en la portada, columnas del pie en privacidad). Lo detectó Lighthouse en la línea base | `Trust.astro:22`, `Contact.astro:29`, `Footer.astro:22,34` | Objetivo | Baja |

### 6.7 SEO

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-41 | Las metaetiquetas de Twitter usan `property=` en lugar de `name=`, que es lo que lee X/Twitter | `Layout.astro:54-58` | Objetivo | Baja |
| A-42 | No hay datos estructurados (JSON-LD `Organization` / `ProfessionalService`, `WebSite`) | `Layout.astro` | Objetivo | Media |
| A-43 | **Toda la oferta vive en una sola URL**: no hay páginas por servicio que posicionen búsquedas específicas, ni versión en inglés con `hreflang`, aunque los mercados son Argentina y EE. UU. (decisión D3) | `src/pages/` | Objetivo | Alta |
| A-44 | `sitemap.xml` y `robots.txt` están escritos a mano (se desactualizan con cada página nueva). Falta `og:locale`, sobra `<meta name="title">` y no hay página 404 propia | `public/sitemap.xml`, `Layout.astro:41` | Objetivo | Baja |
| A-45 | La imagen OG usa el logo y la estética anteriores. El kit de redes ya trae las OG nuevas de 1200×630 | `public/og-image.png`, `Lorenz_Redes_Sociales.zip/Portadas/` | Objetivo | Media |

### 6.8 Performance

Medido sobre el build local (`dist/`, 06/06/2026).

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-46 | Las fuentes se cargan con un **`@import` remoto dentro del CSS** (Google Fonts, dos familias variables con itálicas). Eso arma una cadena que bloquea el render: CSS propio, luego CSS de Google, luego los archivos de fuente. Además hace una petición a un tercero que no hace falta, porque los WOFF2 de la marca están disponibles | `global.css:1`, `dist/_astro/Footer.*.css` (primer byte: `@import"https://fonts.googleapis.com…`) | Objetivo | Media |
| A-47 | GSAP con ScrollTrigger pesa **115,7 KB (45,4 KB gzip)** y se usa solo para la animación del hero | `dist/_astro/Hero.astro_*.js` | Objetivo | Media |
| A-48 | La foto del hero se usa con `heroBackground.src` en un `<img>`, sin `<Image>` ni `srcset`, así que el archivo de 1920 px también se sirve en móvil. El impacto es bajo (60 KB WebP) | `Hero.astro:9` | Objetivo | Baja |
| A-49 | **Riesgo futuro:** los logos SVG maestros nuevos pesan 98–130 KB (33–43 KB gzip) porque el isotipo es un único trazado con miles de puntos. Usarlos tal cual en la barra de navegación aumentaría el peso de cada página | `01_Logos/SVG/lorenz_horizontal_*.svg` (medido) | Objetivo | Media |
| A-50 | `index.html` pesa 77,7 KB (16,7 KB gzip) por clases utilitarias repetidas en bloques copiados | `dist/index.html` | Objetivo | Baja |

### 6.9 Repositorio y mantenibilidad

| ID | Hallazgo | Evidencia | Tipo | Sev. |
|---|---|---|---|---|
| A-51 | El **contenido está hardcodeado y duplicado** en el markup (6 tarjetas, 5 pasos y 4 paneles copiados y pegados, con el SVG repetido 8 veces). Esto bloquea la versión ES + EN (D3) y multiplica el costo de cada cambio de texto | `Services.astro`, `Methodology.astro`, `UseCases.astro` | Objetivo | Alta |
| A-52 | Hay **valores de diseño fuera de los tokens**: hex en atributos `data-scroll-theme`, en `<style>` locales y en clases arbitrarias (`bg-[#0e0a18]`, `rgba(...)`) | `Layout.astro:95`, `global.css:52-66`, `Navbar.astro:49-54`, `ValueProp.astro:20` | Objetivo | Media |
| A-53 | El **material de marca (~48 MB) está en la raíz, sin trackear y sin ignorar**: dos ZIP y un PDF. Basta un `git add .` para que entren al historial | `git status`, `.gitignore` | Objetivo | Media |
| A-54 | El README describe la estética anterior ("fintech/SaaS") y no menciona el sistema de marca. No hay lint, formato ni chequeos de CI además del build | `README.md` | Objetivo | Baja |
| A-55 | El `tailwind.preset.js` del Design System está en formato Tailwind v3 y **no se puede importar** en Tailwind 4 sin traducirlo a `@theme`. Los tokens CSS (`lorenz.css`) sí se pueden usar directo | `04_Tokens/web/tailwind.preset.js` | Objetivo | Media |
| A-56 | Hay assets huérfanos o redundantes: 10 variantes PNG del logo anterior (2 en uso), `favicon.svg` y `favicon.ico` no referenciados, y `dist/` y `.astro/` locales (ignorados) | `src/media/logos/`, `public/` | Objetivo | Baja |
| A-57 | **Riesgo de proceso:** la guía de marca pide "si algo no está acá, no se inventa: se consulta". Varias definiciones que necesita la web no están en el manual (escala tipográfica responsive, estados *hover* y foco, formularios). Hay que derivarlas y documentarlas | `Guia_de_marca_Lorenz.md` | Objetivo | Media |

---

## 7. Checklist del manual (§7) aplicado al sitio actual

| # | Criterio del manual | Estado | Hallazgos |
|---|---|---|---|
| 1 | Logo maestro, versión, color, área de protección y tamaño mínimo correctos | ❌ No cumple | A-01, A-02, A-03 |
| 2 | Fondo Papel (o Noche en oscuro) y superficies Blanco/Grafito | ❌ No cumple | A-05, A-06 |
| 3 | Un solo acento Violeta por vista y la escala de datos solo en gráficos | ❌ No cumple | A-05, A-11 |
| 4 | Todo en Host Grotesk, con la escala tipográfica, alineado a la izquierda | ❌ No cumple | A-04, A-09, A-10 |
| 5 | Cifras con formato regional, signo, unidad y fuente | ❌ No cumple | A-11, A-17 |
| 6 | Textos claros, sin jerga, sin datos inventados sobre la empresa | ❌ No cumple | A-17, A-18, A-19 |
| 7 | Contraste AA en todo texto | ⚠️ Parcial | A-35 |

---

## 8. Fortalezas y activos reutilizables

| Fortaleza | Por qué importa | Evidencia |
|---|---|---|
| Stack estático moderno y liviano | No hay razón técnica para migrar: Astro y Tailwind 4 cubren i18n, imágenes, tokens y páginas por servicio sin dependencias nuevas | `package.json` |
| Despliegue automatizado y simple | Cada etapa se puede publicar y revertir con git | `deploy.yml` |
| Componentes con responsabilidad clara | La estructura por secciones se conserva y cambian la piel y el contenido | `src/components/` |
| Formulario cuidado | Honeypot, consentimiento, política enlazada, estados de envío y error, `aria-live` | `Contact.astro` |
| Metodología en 5 etapas con entregables | Es el contenido más concreto y alineado con "rigor y precisión" del manual | `Methodology.astro` |
| Mensajes de diferenciación valiosos | La propiedad de los datos en la cuenta del cliente, la autonomía (sin dependencia) y "la tecnología es el medio" son argumentos premium aprovechables | `Trust.astro:47-90`, `ConsultingValue.astro:15-23` |
| Respeto de `prefers-reduced-motion` | Es una base de accesibilidad correcta | `global.css:86-94`, `Hero.astro:137` |
| Material de marca listo para web | Tokens CSS, WOFF2, SVG, favicons y OG ya existen, así que el trabajo es de integración y no de diseño de assets | ZIP del Design System y de Redes |

---

## 9. Decisiones

**Tomadas (15/12/2026):**

| ID | Decisión | Afecta |
|---|---|---|
| D1 | Posicionamiento del manual (BI y transformación tecnológica y digital, Argentina y EE. UU., foco en la industria financiera y el mercado de capitales) **más Quantitative Research como línea de servicio** | A-15, A-16 |
| D2 | Los casos de uso actuales son **ilustrativos, no reales** | A-17 |
| D3 | Sitio **en español y en inglés desde el lanzamiento** | A-43, A-51 |
| D4 | La persona de la foto **es del equipo** de Lorenz | A-13 |
| D5 | P8 no es prioritario (el tráfico actual es bajo). En E0 se eliminan los favicons de Astro sin agregar uno de transición: hasta el lanzamiento quedan los íconos PNG declarados en el layout | A-02 |

**Abiertas** (se resuelven en las etapas indicadas en [ROADMAP.md](ROADMAP.md)):

| ID | Decisión pendiente | Por qué no se puede resolver con la documentación |
|---|---|---|
| P1 | Alcance y servicios concretos de la línea **Quantitative Research** | No está descripta en ningún documento |
| P2 | Catálogo final de servicios (¿se mantienen low-code y automatización?) | El manual excluye explícitamente la estrategia comercial (p. 4) |
| P3 | Nombre, rol y texto de la persona de la foto para "Nosotros", y si se suman otras personas | No está documentado |
| P4 | Tratamiento del español: voseo (rioplatense) o neutro | La guía no lo define. El brief y parte del sitio usan voseo |
| P5 | Vigencia de la oferta "diagnóstico sin costo de 30 minutos" y de WhatsApp como canal | Es comercial |
| P6 | Si se pueden usar logos SVG optimizados (menos puntos, misma geometría visible) en lugar de los maestros de 100 KB | El manual exige los archivos maestros (§2.3) |
| P7 | Herramienta de analítica (si se quiere medir la conversión) y sus implicancias de privacidad | No está definido |
| ~~P8~~ | ~~Favicon nuevo en producción antes del lanzamiento~~ | Resuelta en D5 |

---

## 10. Línea base (E0)

Medida el 15/12/2026 sobre producción (`https://lorenz.ar`), antes de cualquier cambio, con Lighthouse 12 en Chrome headless. Móvil: perfil por defecto (Moto G Power, red 4G lenta simulada). Escritorio: `--preset=desktop`.

| Página | Dispositivo | Rendimiento | Accesibilidad | Buenas prácticas | SEO | FCP | LCP | TBT | CLS | Peso total |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | Móvil | **66** | 94 | 100 | 100 | 3,2 s | 3,2 s | 730 ms | 0,02 | 227 KiB |
| `/` | Escritorio | 98 | 94 | 100 | 100 | 0,9 s | 0,9 s | 0 ms | 0,002 | 227 KiB |
| `/privacidad/` | Móvil | 99 | 90 | 100 | 100 | 1,7 s | 1,7 s | 0 ms | 0 | 102 KiB |
| `/privacidad/` | Escritorio | 100 | 90 | 100 | 100 | 0,5 s | 0,5 s | 0 ms | 0,002 | 102 KiB |

**Auditorías que fallan:**
- `color-contrast`: 7 elementos en `/` y 4 en `/privacidad/`, todos en el texto gris del bloque de contacto, del pie y de la fecha de privacidad (4,07:1, 3,95:1 y 4,29:1). Confirma A-35.
- `heading-order`: 2 elementos en `/` y 1 en `/privacidad/`. Origina A-58.

**Lectura:**
- La portada en móvil es la única métrica débil. Los 730 ms de TBT ocurren solo en la portada, y `/privacidad/`, que no carga el hero, no tiene bloqueo, lo que apunta al JS del hero (A-47).
- Lighthouse **no detectó** los contrastes más bajos que se calcularon a mano en A-35 (texto blanco al 30–40 % y violeta sobre fondo oscuro). Esos elementos arrancan invisibles por la animación de aparición, o están sobre capas superpuestas que la herramienta no puede resolver. Por eso, en E6 el contraste se verifica también a mano.

Los informes completos (JSON) se generaron fuera del repo y no se versionan. Para reproducirlos: `npx lighthouse@12 <url> [--preset=desktop]`.

