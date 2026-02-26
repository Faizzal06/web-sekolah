import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Extracurricular from '@/models/Extracurricular';
import { successResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List active extracurriculars
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);

        await dbConnect();

        // Query only active extracurriculars
        const query = { isActive: true };

        const [extracurriculars, total] = await Promise.all([
            Extracurricular.find(query)
                .sort({ name: 1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Extracurricular.countDocuments(query),
        ]);

        return paginatedResponse(extracurriculars, { page, limit, total });
    });
}
