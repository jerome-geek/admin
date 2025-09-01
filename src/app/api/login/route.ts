import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    const body = await request.json().catch(() => ({}));
    const username = String(body?.username || '');
    const password = String(body?.password || '');
    const rawFrom = String(body?.from || '/');

    if (username === 'test' && password === '1234') {
        const cookieStore = await cookies();
        cookieStore.set('auth', '1', {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7,
        });
        let to = rawFrom || '/';
        if (!to.startsWith('/') || to.startsWith('//') || to === '/login')
            to = '/';
        return NextResponse.json({ ok: true, to });
    }

    return new NextResponse('Invalid credentials', { status: 401 });
}
