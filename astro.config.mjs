import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://sulitpicks.com',
  integrations: [tailwind()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  }
});