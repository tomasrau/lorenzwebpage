// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://lorenz.ar',
  // i18n nativo (R-05): español sin prefijo conserva las URL actuales; inglés bajo /en/.
  // Las rutas por idioma están en src/i18n/config.ts.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }
  },
  // Automatización de procesos dejó de ser una línea de servicio (17/12/2026): sus URL publicadas
  // llevan al índice de servicios en lugar de dar 404.
  redirects: {
    '/servicios/automatizacion-de-procesos': '/servicios/',
    '/en/services/process-automation': '/en/services/'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
