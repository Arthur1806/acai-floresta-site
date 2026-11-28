// @ts-check
import { defineConfig } from 'astro/config';

// Defina SITE_URL (ex.: https://acaifloresta.com.br) quando o domínio oficial
// estiver definido. Ele habilita a URL canônica e as URLs absolutas de Open Graph.
const site = process.env.SITE_URL || undefined;
// BASE_PATH: subpasta onde o site é servido (ex.: /acai-floresta-site no GitHub Pages).
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  prefetch: false,
});
