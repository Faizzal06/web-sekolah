import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Admin from '@/models/Admin';
import { verifyPassword, generateToken, setAuthCookie } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        const body = await request.json();
        const { username, password } = body;

        // Validate input
        if (!username || !password) {
            return errorResponse('Username dan password harus diisi', 400);
        }

        await dbConnect();

        // Find admin by username
        const admin = await Admin.findOne({ username });
        if (!admin) {
            return errorResponse('Username atau password salah', 401);
        }

        // Verify password
        const isValid = await verifyPassword(password, admin.password);
        if (!isValid) {
            return errorResponse('Username atau password salah', 401);
        }

        // Update last login
        admin.lastLogin = new Date();
        await admin.save();

        // Generate token
        const token = generateToken({
            userId: admin._id.toString(),
            username: admin.username,
            role: admin.role,
        });

        // Set cookie
        await setAuthCookie(token);

        return successResponse(
            {
                user: {
                    id: admin._id.toString(),
                    username: admin.username,
                    role: admin.role,
                },
            },
            'Login berhasil'
        );
    });
}
