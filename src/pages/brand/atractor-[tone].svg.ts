/**
 * Atractor de Lorenz como archivo SVG estático (REDESIGN §5.5 · R-03).
 *
 * Genera /brand/atractor-arena.svg, -grafito.svg y -violeta-400.svg en el build. Se usan con
 * <img> cuando el atractor no se anima (por ejemplo, en el pie): el archivo se cachea entre páginas
 * y no suma peso al HTML. El color sale de los tokens del paquete (lorenz-tokens.css), no se copia.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import tokens from '../../styles/lorenz-tokens.css?raw';
import { attractorPath, attractorTones, type AttractorTone } from '../../lib/attractor';

function tokenValue(name: string): string {
  const match = tokens.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`));
  if (!match) throw new Error(`atractor: no se encontró el token ${name} en lorenz-tokens.css`);
  return match[1];
}

export const getStaticPaths = (() =>
  Object.keys(attractorTones).map((tone) => ({ params: { tone } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const tone = params.tone as AttractorTone;
  const { d, viewBox } = attractorPath();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><path d="${d}" fill="none" stroke="${tokenValue(attractorTones[tone])}" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>\n`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
