import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';
import { deleteImage } from '@/lib/cloudinary';

// GET - Get blog by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const blog = await Blog.findById(id);

        if (!blog) {
            return errorResponse('Blog tidak ditemukan', 404);
        }

        return successResponse(blog);
    });
}

// PUT - Update blog
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;
        const body = await request.json();

        await dbConnect();

        const blog = await Blog.findById(id);

        if (!blog) {
            return errorResponse('Blog tidak ditemukan', 404);
        }

        // If cover image changed, delete old one from Cloudinary
        if (body.coverImagePublicId && blog.coverImagePublicId && body.coverImagePublicId !== blog.coverImagePublicId) {
            await deleteImage(blog.coverImagePublicId);
        }

        // Handle publish date
        if (body.published && !blog.published && !blog.publishedAt) {
            body.publishedAt = new Date();
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return successResponse(updatedBlog, 'Blog berhasil diperbarui');
    });
}

// DELETE - Delete blog
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const blog = await Blog.findById(id);

        if (!blog) {
            return errorResponse('Blog tidak ditemukan', 404);
        }

        // Delete cover image from Cloudinary
        if (blog.coverImagePublicId) {
            await deleteImage(blog.coverImagePublicId);
        }

        await Blog.findByIdAndDelete(id);

        return successResponse(null, 'Blog berhasil dihapus');
    });
}
