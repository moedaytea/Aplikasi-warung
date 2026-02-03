import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/lib/auth';

// Add the paths that don't require authentication
const publicPaths = ['/login', '/register', '/forgot-password', '/api/auth/login', '/api/auth/register'];

export async function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Check if it's a public path
    if (publicPaths.includes(path)) {
        return NextResponse.next();
    }

    const session = request.cookies.get('session')?.value;

    if (!session) {
        // Redirect to login if no session
        if (path.startsWith('/api/')) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
        await decrypt(session);
        return NextResponse.next();
    } catch (error) {
        // Redirect to login if session is invalid
        if (path.startsWith('/api/')) {
            return NextResponse.json({ error: 'Session expired' }, { status: 401 });
        }
        return NextResponse.redirect(new URL('/login', request.url));
    }
}

// Config to match all paths except for static files
export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
