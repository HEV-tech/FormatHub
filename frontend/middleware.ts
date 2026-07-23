import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './i18n/config';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Проверяем, есть ли локаль в начале пути
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    // Если локаль есть – пропускаем без изменений
    if (pathnameHasLocale) {
        return NextResponse.next();
    }

    // Определяем предпочтительный язык из браузера
    const acceptLanguage = request.headers.get('accept-language') || '';
    const preferredLocale = acceptLanguage.split(',')[0]?.split('-')[0] || defaultLocale;
    const locale = locales.includes(preferredLocale as any) ? preferredLocale : defaultLocale;

    // Редирект с добавлением локали
    const url = new URL(`/${locale}${pathname}`, request.url);
    return NextResponse.redirect(url);
}

// Исключаем системные и статические пути
export const config = {
    matcher: ['/((?!_next|api|favicon|icons|images|.*\\.).*)'],
};