/**
 * sitemap.xml generado (ROADMAP E2 · R-06, A-44; E4: páginas de servicio).
 * Lista cada página en cada idioma con sus alternativas (xhtml:link): las del mapa de rutas y una
 * por línea de servicio. La 404 no se incluye.
 */
import type { APIRoute } from 'astro';
import { routes, locales, defaultLocale, withBase, type PagePaths } from '../i18n/config';
import { getServices } from '../i18n/content';

export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => new URL(withBase(path), site).href;
  const pages: PagePaths[] = [...Object.values(routes), ...(await getServices(defaultLocale)).map((service) => service.paths)];

  const urls = pages.flatMap((paths) => {
    const links = [
      ...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(paths[l])}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(paths[defaultLocale])}"/>`
    ].join('\n');
    return locales.map((l) => `  <url>\n    <loc>${absolute(paths[l])}</loc>\n${links}\n  </url>`);
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
