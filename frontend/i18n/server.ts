import { locales, defaultLocale, type Locale } from './config';

const dictionaries = {
    en: () => import('./dictionaries/en.json').then((module) => module.default),
    ru: () => import('./dictionaries/ru.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
    if (!locales.includes(locale)) {
        return dictionaries[defaultLocale]();
    }
    return dictionaries[locale]();
};