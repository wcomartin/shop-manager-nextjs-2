import { NextResponse } from 'next/server';
import { z } from 'zod';
import { authenticateUser } from '~/server/lib/users';
import { createSession } from '~/server/lib/auth';

const signinSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = signinSchema.parse(body);

        const user = await authenticateUser(email, password);
        await createSession(user);

        return NextResponse.json({ user });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 401 }
        );
    }
}