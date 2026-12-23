// @ts-check
import { defineConfig } from 'astro/config';

// Same URL scheme as equilibrium: Russian at "/", the rest under /<code>.
export default defineConfig({
  // ponytail: placeholder domain until the real one is picked.
  site: 'https://palira.bangertstudio.kz',
  trailingSlash: 'never',
  i18n: {
    locales: ['ru', 'en', 'de', 'es', 'fr', 'pt', 'tr', 'kk'],
    defaultLocale: 'ru',
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
});
