import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Achievement from '@/models/Achievement';
import { successResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List achievements
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const category = searchParams.get('category');
        const level = searchParams.get('level');
        const featured = searchParams.get('featured');

        await dbConnect();

        // Build query
        const query: Record<string, unknown> = {};

        if (category) {
            query.category = category;
        }

        if (level) {
            query.level = level;
        }

        if (featured === 'true') {
            query.featured = true;
        }

        const [achievements, total] = await Promise.all([
            Achievement.find(query)
                .sort({ date: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Achievement.countDocuments(query),
        ]);

        return paginatedResponse(achievements, { page, limit, total });
    });
}
