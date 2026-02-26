import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Setting from '@/models/Setting';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

// GET - Get setting by key
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ key: string }> }
) {
    return handleApiError(async () => {
        const { key } = await params;

        await dbConnect();

        const setting = await Setting.findOne({ key });

        if (!setting) {
            return errorResponse('Setting tidak ditemukan', 404);
        }

        return successResponse({
            key: setting.key,
            value: setting.value,
            type: setting.type,
        });
    });
}
