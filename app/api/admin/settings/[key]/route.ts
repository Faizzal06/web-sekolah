import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Setting from '@/models/Setting';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

// GET - Get setting by key
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ key: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { key } = await params;

        await dbConnect();

        const setting = await Setting.findOne({ key });

        if (!setting) {
            return errorResponse('Setting tidak ditemukan', 404);
        }

        return successResponse(setting);
    });
}

// PUT - Update setting
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ key: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { key } = await params;
        const body = await request.json();

        await dbConnect();

        const setting = await Setting.findOneAndUpdate(
            { key },
            {
                $set: {
                    value: body.value,
                    type: body.type,
                    label: body.label,
                    group: body.group,
                }
            },
            { new: true, upsert: true, runValidators: true }
        );

        return successResponse(setting, 'Setting berhasil diperbarui');
    });
}
