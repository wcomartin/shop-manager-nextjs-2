import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export interface SessionUser {
    id: number;
    email: string;
}

const JWT_SECRET = process.env.JWT_SECRET!;
const COOKIE_NAME: string = 'authtoken';

export async function createSession(user: SessionUser): Promise<void> {
    const token = jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: '7d' }
    );

    const cookieStore = await cookies();
    const cookieProps: any = {
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
        path: '/',
    }
    cookieStore.set(cookieProps);
}

export async function getSession(): Promise<SessionUser | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(COOKIE_NAME as any)?.value;

        if (!token) return null;

        const decoded = jwt.verify(token, JWT_SECRET) as SessionUser;
        return decoded;
    } catch (error) {
        return null;
    }
}

export async function destroySession(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME as any);
}