import { getRequestConfig } from 'next-intl/server';
import { locales, defaultLocale, type Locale } from './config';

// M4: wire next-intl request config so messages are available to
// NextIntlClientProvider / useTranslations. Documents live in i18n/dictionaries.
export default getRequestConfig(async ({ locale }) => {
    const active = (locales as readonly string[]).includes(locale)
        ? (locale as Locale)
        : defaultLocale;

    let messages: Record<string, any> = {};
    try {
        messages = (await import(`./dictionaries/${active}.json`)).default;
    } catch {
        messages = (await import(`./dictionaries/${defaultLocale}.json`)).default;
    }

    return { locale: active, messages };
});
