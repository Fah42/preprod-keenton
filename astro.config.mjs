import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://keenton.com',

  integrations: [vue(), mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()]
  }
});
