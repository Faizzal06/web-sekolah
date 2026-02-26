import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import { successResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List active teachers
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const position = searchParams.get('position');

        await dbConnect();

        // Build query for active teachers
        const query: Record<string, unknown> = { isActive: true };

        if (position) {
            query.position = position;
        }

        const [teachers, total] = await Promise.all([
            Teacher.find(query)
                .sort({ order: 1, name: 1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Teacher.countDocuments(query),
        ]);

        return paginatedResponse(teachers, { page, limit, total });
    });
}
