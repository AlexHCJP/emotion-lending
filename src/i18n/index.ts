import ru from './locales/ru.json';
import en from './locales/en.json';
import de from './locales/de.json';
import es from './locales/es.json';
import fr from './locales/fr.json';
import pt from './locales/pt.json';
import tr from './locales/tr.json';
import kk from './locales/kk.json';

export const LOCALES = ['ru', 'en', 'de', 'es', 'fr', 'pt', 'tr', 'kk'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'ru';

/** Switcher labels, written in their own language. */
export const LOCALE_LABELS: Record<Locale, string> = {
  ru: 'Русский', en: 'English', de: 'Deutsch', es: 'Español',
  fr: 'Français', pt: 'Português', tr: 'Türkçe', kk: 'Қазақша',
};
export const HTML_LANG: Record<Locale, string> = {
  ru: 'ru-RU', en: 'en-US', de: 'de-DE', es: 'es', fr: 'fr-FR', pt: 'pt-BR', tr: 'tr-TR', kk: 'kk-KZ',
};
export const OG_LOCALES: Record<Locale, string> = {
  ru: 'ru_RU', en: 'en_US', de: 'de_DE', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', tr: 'tr_TR', kk: 'kk_KZ',
};

const messages: Record<Locale, unknown> = { ru, en, de, es, fr, pt, tr, kk };

export function formatDate(locale: Locale, date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, options).format(date);
}

/**
 * The only place a page path is built, so canonical, hreflang and links
 * agree. `page` is '' for home, '/privacy', '/terms', '/support'.
 */
export function pathFor(locale: Locale, page = ''): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return prefix + page || '/';
}

/** `t('hero.title')` - dotted key, `{name}` placeholders. */
export function useT(locale: Locale) {
  return (key: string, params: Record<string, string | number> = {}): string => {
    const value = key
      .split('.')
      .reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], messages[locale]);
    if (typeof value !== 'string') throw new Error(`Missing translation ${locale}:${key}`);
    return value.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ''));
  };
}

/** Structured content (lists, FAQ, sections) for pages that iterate it. */
export function messagesFor(locale: Locale): any {
  return messages[locale];
}
