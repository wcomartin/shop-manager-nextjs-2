import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createUser } from '~/server/lib/users';
import { createSession } from '~/server/lib/auth';

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = signupSchema.parse(body);

        const user = await createUser(email, password);
        await createSession(user);

        return NextResponse.json({ user }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }
}