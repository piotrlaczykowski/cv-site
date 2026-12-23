import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://astrofy-template.netlify.app',
  integrations: [mdx(), sitemap()],
  // Keep the pre-v7 whitespace handling; the v7 default ('jsx') drops spaces between inline elements.
  compressHTML: true
});