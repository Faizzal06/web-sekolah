import { getSession } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

export async function GET() {
    return handleApiError(async () => {
        const session = await getSession();

        if (!session) {
            return errorResponse('Not authenticated', 401);
        }

        return successResponse({
            user: {
                id: session.userId,
                username: session.username,
                role: session.role,
            },
            expires: session.expires,
        });
    });
}
