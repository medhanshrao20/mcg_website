import createMiddleware from 'next-intl/middleware';
export default createMiddleware({ locales: ['en', 'te', 'hi'], defaultLocale: 'en', localePrefix: 'always', localeDetection: true });
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
