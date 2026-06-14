// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

// all CSS/JS forced external so the CSP in public/_headers needs no 'unsafe-inline'
export default defineConfig({
  site: 'https://davidagugharam.com',
  integrations: [sitemap(), react()],
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});