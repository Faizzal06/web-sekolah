import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET!;
const TOKEN_NAME = 'auth_token';
const TOKEN_EXPIRY = '24h';

export interface TokenPayload {
    userId: string;
    username: string;
    role: 'admin' | 'editor';
}

export interface AuthSession extends TokenPayload {
    expires: Date;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

// Verify password
export async function verifyPassword(
    password: string,
    hashedPassword: string
): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// Generate JWT token
export function generateToken(payload: TokenPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

// Verify JWT token
export function verifyToken(token: string): TokenPayload | null {
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
        return decoded;
    } catch {
        return null;
    }
}

// Set auth cookie
export async function setAuthCookie(token: string): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.set(TOKEN_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24, // 24 hours
        path: '/',
    });
}

// Remove auth cookie
export async function removeAuthCookie(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(TOKEN_NAME);
}

// Get current session from cookie
export async function getSession(): Promise<AuthSession | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(TOKEN_NAME)?.value;

    if (!token) {
        return null;
    }

    const payload = verifyToken(token);
    if (!payload) {
        return null;
    }

    return {
        ...payload,
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
    };
}

// Check if user is authenticated (for API routes)
export async function isAuthenticated(): Promise<boolean> {
    const session = await getSession();
    return session !== null;
}

// Check if user has admin role
export async function isAdmin(): Promise<boolean> {
    const session = await getSession();
    return session?.role === 'admin';
}

// Middleware helper - verify auth for API routes
export async function requireAuth(): Promise<AuthSession> {
    const session = await getSession();
    if (!session) {
        throw new Error('Unauthorized');
    }
    return session;
}
