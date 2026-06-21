// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

// CSS is inlined into <head> (CSP allows 'unsafe-inline' styles) so there are no
// render-blocking stylesheet requests; fonts/images stay external (font-src 'self')
export default defineConfig({
  site: 'https://davidagugharam.com',
  integrations: [sitemap(), react()],
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 0 } },
});