import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'ar', 'fr', 'es', 'de', 'it', 'pt', 'ja', 'ko', 'nl', 'ru', 'zh'],
  defaultLocale: 'en',
  localePrefix: 'always',
});
