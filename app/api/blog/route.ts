import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { successResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List published blogs
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const category = searchParams.get('category');
        const tag = searchParams.get('tag');

        await dbConnect();

        // Build query for published blogs
        const query: Record<string, unknown> = { published: true };

        if (category) {
            query.category = category;
        }

        if (tag) {
            query.tags = tag;
        }

        const [blogs, total] = await Promise.all([
            Blog.find(query)
                .select('-content') // Exclude content for list view
                .sort({ publishedAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Blog.countDocuments(query),
        ]);

        return paginatedResponse(blogs, { page, limit, total });
    });
}
