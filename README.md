# Lorenz · sitio web

Sitio institucional de Lorenz (lorenz.ar), consultora de Business Intelligence, datos y Quantitative Research. Está en español (`/`) y en inglés (`/en/`) y se publica en GitHub Pages.

El diseño sigue el Manual de marca v1.0 de Lorenz y su Design System. Cómo editar los textos y traducirlos está en [CONTENIDO.md](CONTENIDO.md).

## Stack

- [Astro 6](https://astro.build/), sitio estático
- [Tailwind CSS 4](https://tailwindcss.com/), con los tokens de marca en `@theme`
- TypeScript estricto
- Formulario por AJAX con [FormSubmit](https://formsubmit.co/), que envía a info@lorenz.ar
- Sin otras dependencias de ejecución. Las animaciones usan CSS y scripts propios de 1 a 2 KB

## Entorno local

Node.js viene del ambiente de Conda `tommyrauwebpage` (Node 22, la misma versión que usa el despliegue).

```bash
conda activate tommyrauwebpage
npm install
```

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321`, con recarga en vivo |
| `npm run build` | Genera el sitio en `./dist/` (21 páginas) |
| `npm run preview` | Sirve `./dist/` tal como quedará publicado. Después de cada cambio hay que volver a correr el build |

## Sistema de marca

- **Tokens.** `src/styles/lorenz-tokens.css` es copia textual del paquete de marca (colores, espaciado, tipografía, modo oscuro). `src/styles/global.css` los expone a Tailwind con el prefijo `lz-` y agrega los tokens propios de la web (radios, sombras, escala tipográfica responsive).
- **Tipografía.** Host Grotesk 400, 500 y 600 autoalojada en `public/fonts/` (`fonts.css`). El sitio no pide nada a Google Fonts.
- **Logos y favicons.** PNG maestros del paquete en `public/brand/logos/` y favicons en `public/`. El componente `Logo` hace fallar el build si se usa por debajo del tamaño mínimo del manual. La procedencia de cada archivo está en `src/assets/brand/ORIGEN.md`.
- **Atractor de Lorenz.** `src/lib/attractor.ts` lo calcula en el build, ajustado a la plantilla del manual.
- **Íconos.** Trazados de Lucide (licencia ISC) en `src/components/ui/icons.ts`, con trazo de 1,75 px.
- **Componentes.** Están en `src/components/ui/` y no tienen texto propio, porque lo leen de `src/i18n/` y `src/content/`.

No uses colores, radios ni tamaños fuera de los tokens. Si hace falta uno nuevo, se agrega como token en `global.css`, con un comentario que explique su uso.

## Contenido e idiomas

- Los textos de interfaz están en `src/i18n/es.ts` y `src/i18n/en.ts`, con las mismas claves.
- El contenido estructurado está en colecciones YAML, separado por idioma: `src/content/<colección>/<es|en>/`. Las colecciones son `services`, `method`, `problems` y `scenarios`, y sus esquemas están en `src/content.config.ts`.
- Las URL de cada página en los dos idiomas están en `routes` (`src/i18n/config.ts`). De ahí salen el canonical, el `hreflang`, el selector de idioma y el sitemap.

El detalle de cada clave y las reglas de redacción están en [CONTENIDO.md](CONTENIDO.md).

### Agregar un servicio

1. Creá `src/content/services/es/<slug>.yaml` y su par en `src/content/services/en/` con el mismo nombre de archivo. Copiá la estructura de un servicio existente.
2. Completá los campos:
   - `order`: posición en las listas.
   - `icon`: un nombre de `src/components/ui/icons.ts`. Si no está, se agrega desde Lucide.
   - `enSlug`: la URL en inglés, `/en/services/<enSlug>/`.
   - `title`, `summary`, `description` y `features`.
   - `formValue`: el valor que llega en el email del formulario. Una vez publicado, no lo cambies.
3. Si el servicio debe tener un escenario, agregalo en `src/content/scenarios/{es,en}/` con `service: <slug>`. Si el slug no existe, el build falla.
4. Corré `npm run build`. La página, la tarjeta, el pie, el formulario y el sitemap se actualizan solos.

## Verificación antes de publicar

1. `npm run build` sin errores y `npx -y -p typescript@5 tsc --noEmit -p .` sin errores de tipos.
2. `npm run preview` y revisión visual en móvil (375 px) y escritorio (1440 px), en los dos idiomas.
3. Lighthouse (DevTools o `npx lighthouse@12 <url>`) en las páginas que cambiaron. La referencia es 99 a 100 en las cuatro categorías.
4. Si cambiaste textos, ninguna página debe mostrar el marcador `[EN]`, que indica una traducción faltante.

En la última verificación completa (diciembre de 2026), axe no encontró violaciones de WCAG 2.1 AA y Lighthouse dio entre 99 y 100 en todas las plantillas.

## Formulario de contacto

FormSubmit solo acepta envíos desde el dominio publicado. Desde `localhost` el envío falla, y eso es lo esperado. Si FormSubmit no responde en 20 segundos, el formulario muestra un error con el email alternativo.

## Publicación

Cada push a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). El workflow compila con Node 22 y publica `./dist/` en GitHub Pages, con el dominio `lorenz.ar` (archivo `public/CNAME`). Si el build falla, el sitio anterior sigue publicado.

El trabajo se hace en ramas y llega a `main` por pull request. Para volver atrás un despliegue, hacé `git revert` del commit de merge y push a `main`.
