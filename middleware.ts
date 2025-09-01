import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // allow public files and Next internals
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api/health') ||
        pathname.startsWith('/favicon') ||
        pathname.startsWith('/robots') ||
        pathname.startsWith('/sitemap') ||
        pathname.startsWith('/assets') ||
        pathname.match(/\.(?:png|jpg|jpeg|svg|gif|ico|webp|css|js|map)$/)
    ) {
        return NextResponse.next();
    }

    const isLogin = pathname.startsWith('/login');
    const isAuthApi =
        pathname.startsWith('/api/login') || pathname.startsWith('/api/logout');
    const hasAuth = Boolean(request.cookies.get('auth')?.value);

    if (!hasAuth && !isLogin && !isAuthApi) {
        const url = new URL('/login', request.url);
        url.searchParams.set('from', pathname);
        return NextResponse.redirect(url);
    }

    if (hasAuth && isLogin) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // protect everything except api routes you explicitly allow and static files
        '/((?!api/health|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|public).*)',
    ],
};
