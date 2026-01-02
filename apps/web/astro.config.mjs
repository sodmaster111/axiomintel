import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sodmaster111.github.io',
  base: '/axiomintel/',
  integrations: [mdx(), sitemap()],
});
