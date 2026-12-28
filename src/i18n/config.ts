export type Locale = 'en' | 'zh-tw';

export const DEFAULT_LOCALE: Locale = 'en';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'zh-tw'] as const;

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: 'en',
  'zh-tw': 'zh-Hant-TW',
};

export function normalizePathname(pathname: string): string {
  const withoutTrailing = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  if (normalized === '/zh-tw') {
    return '/';
  }
  if (normalized.startsWith('/zh-tw/')) {
    return normalized.slice('/zh-tw'.length);
  }
  return normalized;
}

export function localizePath(routePath: string, locale: Locale): string {
  const normalized = normalizePathname(routePath);
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return normalized === '/' ? '/zh-tw' : `/zh-tw${normalized}`;
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(currentPathname);
  return localizePath(basePath, targetLocale);
}
