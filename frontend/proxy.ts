import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const locales = ['en', 'ru'];
const defaultLocale = 'en';

export default function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Пропускаем пути с локалью
    const hasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
    );
    if (hasLocale) return NextResponse.next();

    // Редирект с добавлением локали
    const acceptLanguage = request.headers.get('accept-language') || '';
    const preferred = acceptLanguage.split(',')[0]?.split('-')[0] || defaultLocale;
    const locale = locales.includes(preferred) ? preferred : defaultLocale;

    const url = new URL(`/${locale}${pathname}`, request.url);
    return NextResponse.redirect(url);
}

export const config = {
    matcher: '/((?!_next|api|favicon|icons|images|.*\\.).*)',
};
