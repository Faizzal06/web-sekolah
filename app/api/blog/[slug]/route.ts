import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

// GET - Get blog by slug
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    return handleApiError(async () => {
        const { slug } = await params;

        await dbConnect();

        const blog = await Blog.findOne({ slug, published: true });

        if (!blog) {
            return errorResponse('Blog tidak ditemukan', 404);
        }

        // Increment view count
        blog.views += 1;
        await blog.save();

        return successResponse(blog);
    });
}
