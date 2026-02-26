import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Gallery from '@/models/Gallery';
import { successResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List gallery images
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const category = searchParams.get('category');
        const featured = searchParams.get('featured');

        await dbConnect();

        // Build query
        const query: Record<string, unknown> = {};

        if (category) {
            query.category = category;
        }

        if (featured === 'true') {
            query.featured = true;
        }

        const [gallery, total] = await Promise.all([
            Gallery.find(query)
                .sort({ date: -1, createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Gallery.countDocuments(query),
        ]);

        return paginatedResponse(gallery, { page, limit, total });
    });
}
