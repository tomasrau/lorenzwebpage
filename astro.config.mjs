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
  vite: {
    plugins: [tailwindcss()]
  }
});
