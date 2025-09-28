import { getIronSession, IronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export interface SessionData {
    user?: {
        id: number;
        email: string;
    };
}

const sessionOptions = {
    password: process.env.SECRET_COOKIE_PASSWORD!, // Must be at least 32 characters
    cookieName: 'myapp-session',
    cookieOptions: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax' as const,
    },
};

// For API routes - works with Next.js cookies
export async function getSession(): Promise<IronSession<SessionData>> {
    const cookieStore = await cookies();
    return getIronSession<SessionData>(cookieStore, sessionOptions);
}

export async function getSessionFromRequest(
    req: NextRequest,
    res: NextResponse
): Promise<IronSession<SessionData>> {
    return getIronSession<SessionData>(req, res, sessionOptions);
}