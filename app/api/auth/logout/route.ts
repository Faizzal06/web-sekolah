import { removeAuthCookie } from '@/lib/auth';
import { successResponse, handleApiError } from '@/lib/api';

export async function POST() {
    return handleApiError(async () => {
        await removeAuthCookie();
        return successResponse(null, 'Logout berhasil');
    });
}
