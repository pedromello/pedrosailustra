import pt from './pt.json';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';
import { localPath } from '../data/site';

export const locales = ['pt', 'en', 'es', 'fr'] as const;
export type Locale = typeof locales[number];
export const messages: Record<Locale, typeof pt> = { pt, en, es, fr };
export const languageNames: Record<Locale, string> = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français' };
export const localePath = (locale: Locale, suffix = '') => localPath(`${locale}/${suffix}`);
