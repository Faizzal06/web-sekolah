import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Setting from '@/models/Setting';
import { requireAuth } from '@/lib/auth';
import { successResponse, handleApiError } from '@/lib/api';

// GET - Get all settings (admin)
export async function GET() {
    return handleApiError(async () => {
        await requireAuth();

        await dbConnect();

        const settings = await Setting.find({}).sort({ group: 1, key: 1 }).lean();

        // Group settings by group
        const grouped = settings.reduce((acc, setting) => {
            const group = setting.group;
            if (!acc[group]) {
                acc[group] = [];
            }
            acc[group].push(setting);
            return acc;
        }, {} as Record<string, typeof settings>);

        return successResponse({
            settings,
            grouped,
        });
    });
}
