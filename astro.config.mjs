// @ts-check
import { defineConfig } from 'astro/config';

// Same URL scheme as equilibrium: Russian at "/", English under /en.
export default defineConfig({
  // ponytail: placeholder domain until the real one is picked.
  site: 'https://palitra.bangertstudio.kz',
  trailingSlash: 'never',
  i18n: {
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
});
