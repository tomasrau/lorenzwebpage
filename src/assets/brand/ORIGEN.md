# Origen de los assets de marca

Todos los archivos de marca que usa el sitio se copian **sin modificar** de los paquetes oficiales. Los paquetes viven en la raíz del repo y no se versionan (`.gitignore`). Para verificar una copia, compará su SHA-256 con el del archivo dentro del ZIP.

Paquetes de origen:
- `Lorenz_Design_System_v1.zip` (Design System v1.0, diciembre 2026). Se abrevia como `DS` en la tabla.
- `Lorenz_Redes_Sociales.zip` (07_Redes_Sociales). Se abrevia como `Redes`.

| Archivo en el repo | Origen | SHA-256 (12) |
|---|---|---|
| `public/brand/logos/lorenz_horizontal_sin-slogan_tinta_600px.png` | `DS/01_Logos/PNG/` | `ebba7b2f75a7` |
| `public/brand/logos/lorenz_horizontal_sin-slogan_papel_600px.png` | `DS/01_Logos/PNG/` | `1baf15f06735` |
| `public/brand/logos/lorenz_horizontal_con-slogan_papel_600px.png` | `DS/01_Logos/PNG/` | `fce453525617` |
| `public/brand/logos/lorenz_isotipo_tinta_256px.png` | `DS/01_Logos/PNG/` | `187399a8cd8e` |
| `public/brand/logos/lorenz_isotipo_papel_256px.png` | `DS/01_Logos/PNG/` | `d2c48a88ebed` |
| `public/fonts/HostGrotesk-Regular.woff2` | `DS/03_Tipografia/web/` | `c6ed58f1f4b7` |
| `public/fonts/HostGrotesk-Medium.woff2` | `DS/03_Tipografia/web/` | `161f12e7c8bc` |
| `public/fonts/HostGrotesk-SemiBold.woff2` | `DS/03_Tipografia/web/` | `49b24626ff5e` |
| `public/fonts/OFL.txt` | `DS/03_Tipografia/OFL.txt` (licencia de la fuente) | — |
| `public/favicon.ico` | `DS/01_Logos/Favicon_App/favicon.ico` | `fd3bf5405cc2` |
| `public/favicon-32.png` | `DS/01_Logos/Favicon_App/lorenz_icon_32px.png` | `61fa97e1e1ae` |
| `public/icon-192.png` | `DS/01_Logos/Favicon_App/lorenz_icon_192px.png` | `46c84f9a60af` |
| `public/apple-touch-icon.png` | `DS/01_Logos/Favicon_App/apple-touch-icon.png` | `e2a5990cc74a` |
| `public/og-image.png` | `Redes/Portadas/lorenz_portada_compartir_link_og_1200x630_claro.png` (exportada a 2400×1260) | `1218a592eefd` |
| `src/styles/lorenz-tokens.css` | `DS/04_Tokens/web/lorenz.css`, líneas 14–117, textual | — |

## Decisiones de uso

- **Logos en PNG de 600 px, no en SVG.** Los SVG maestros pesan 98–130 KB porque el isotipo es un único trazado con miles de puntos (AUDIT A-49). Los PNG de 600 px son archivos maestros del mismo paquete (manual §2.3), pesan 16–21 KB y su resolución es entre 2,7× y 4× el tamaño de uso, así que se ven nítidos.
- **Versiones** (manual §2.4):
  - Encabezado: horizontal **sin** slogan, porque mide menos de 200 px.
  - Pie: horizontal **con** slogan a 200–220 px.
- **Isotipo** (E3): PNG de 256 px para usos de hasta 128 px (Nosotros, 404). El componente `Logo` no permite tamaños por debajo de los mínimos del manual §2.4.
- **Íconos** (E3): trazados copiados de Lucide (`lucide-static` 1.92.0, licencia ISC; los derivados de Feather, MIT) a `src/components/ui/icons.ts`. Licencia completa en `src/components/ui/LUCIDE-LICENSE.txt`.
- **Atractor** (E3): no es un archivo del paquete. Lo genera `src/lib/attractor.ts` en el build con los parámetros ajustados a `DS/05_Aplicaciones/SVG/lorenz_web_portada.svg` (ver el comentario del archivo).
- **Pesos tipográficos:** solo se cargan 400, 500 y 600 (REDESIGN §5.2).

Para actualizar un asset, copialo de nuevo desde el paquete y actualizá el hash en esta tabla.
