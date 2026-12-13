import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://news.otlab.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
