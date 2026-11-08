import { NextRequest, NextResponse } from 'next/server';
import { createSession, getSessionCookie } from '@/lib/admin';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';

// Server-side safe In-Memory Rate Limiter
interface LoginAttempt {
    count: number;
    firstAttemptTime: number;
}

const loginAttemptsMap = new Map<string, LoginAttempt>();
const MAX_FAILED_ATTEMPTS = 5;
const BLOCK_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function getClientIp(request: NextRequest): string {
    const forwarded = request.headers.get('x-forwarded-for');
    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    const realIp = request.headers.get('x-real-ip');
    if (realIp) {
        return realIp.trim();
    }
    return '127.0.0.1';
}

function checkRateLimit(ip: string): { isBlocked: boolean; remainingMs: number } {
    const now = Date.now();
    const attempt = loginAttemptsMap.get(ip);

    if (!attempt) {
        return { isBlocked: false, remainingMs: 0 };
    }

    if (now - attempt.firstAttemptTime > BLOCK_WINDOW_MS) {
        loginAttemptsMap.delete(ip);
        return { isBlocked: false, remainingMs: 0 };
    }

    if (attempt.count >= MAX_FAILED_ATTEMPTS) {
        const remainingMs = BLOCK_WINDOW_MS - (now - attempt.firstAttemptTime);
        return { isBlocked: true, remainingMs };
    }

    return { isBlocked: false, remainingMs: 0 };
}

function recordFailedAttempt(ip: string) {
    const now = Date.now();
    const attempt = loginAttemptsMap.get(ip);

    if (!attempt || (now - attempt.firstAttemptTime > BLOCK_WINDOW_MS)) {
        loginAttemptsMap.set(ip, { count: 1, firstAttemptTime: now });
    } else {
        attempt.count += 1;
    }
}

function clearAttempt(ip: string) {
    loginAttemptsMap.delete(ip);
}

export async function POST(request: NextRequest) {
    const ip = getClientIp(request);
    const { isBlocked, remainingMs } = checkRateLimit(ip);

    if (isBlocked) {
        const remainingMinutes = Math.ceil(remainingMs / 60000);
        return NextResponse.json(
            { error: `Too many failed login attempts. Please try again in ${remainingMinutes} minute(s).` },
            { status: 429 }
        );
    }

    try {
        const { password } = await request.json();

        if (!ADMIN_PASSWORD || password !== ADMIN_PASSWORD) {
            recordFailedAttempt(ip);
            return NextResponse.json(
                { error: 'Invalid password or ADMIN_PASSWORD not configured' },
                { status: 401 }
            );
        }

        clearAttempt(ip);
        const token = createSession();
        const response = NextResponse.json({ success: true });
        response.cookies.set(getSessionCookie(token));

        return response;
    } catch {
        return NextResponse.json(
            { error: 'Login failed' },
            { status: 500 }
        );
    }
}
