import { NextResponse } from 'next/server';
import { destroySession } from '~/server/lib/auth';

export async function POST() {
    await destroySession();
    return NextResponse.json({ message: 'Signed out' });
}