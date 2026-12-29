import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const siteDomain =
  (typeof process !== 'undefined' && process.env?.CURRENT_SITE_DOMAIN) || 'threekingsmonument.com';

// https://astro.build/config
export default defineConfig({
  site: `https://${siteDomain}`,
  output: 'static',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'th',
    locales: ['th', 'en', 'zh'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
