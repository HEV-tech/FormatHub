import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { locales, defaultLocale } from '../../i18n/config';

export default async function LayoutLocale({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const active = (locales as readonly string[]).includes(locale) ? locale : defaultLocale;
  // next-intl v4 requires setRequestLocale so the locale is resolved during static
  // rendering — without it the [locale] segment 404s.
  setRequestLocale(active);
  // Server-side: read messages via getRequestConfig (i18n/request.ts), then hand
  // them to the client provider. Using useMessages() here would fail because no
  // provider exists yet at this level.
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={active} messages={messages}>
      <div lang={active}>
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </NextIntlClientProvider>
  );
}
