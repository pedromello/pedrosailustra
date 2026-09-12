export const locales = ['pt', 'en', 'es', 'fr'];
export const preferenceKey = 'pedrosa.locale';

export function selectLocale(preferences = [], saved = null) {
  if (locales.includes(saved)) return saved;
  for (const preference of preferences) {
    const language = String(preference).toLowerCase().split(/[-_]/)[0];
    if (locales.includes(language)) return language;
  }
  return 'pt';
}

export function localeFromPath(pathname, base = '/') {
  const prefix = base.replace(/\/$/, '') + '/';
  if (!pathname.startsWith(prefix)) return undefined;
  const segment = pathname.slice(prefix.length).split('/')[0];
  return locales.includes(segment) ? segment : undefined;
}
