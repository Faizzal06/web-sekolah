import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';
import { generateSlug } from '@/lib/utils';

// GET - List all blogs (admin)
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const category = searchParams.get('category');
        const published = searchParams.get('published');
        const search = searchParams.get('search');

        await dbConnect();

        // Build query
        const query: Record<string, unknown> = {};

        if (category) {
            query.category = category;
        }

        if (published === 'true') {
            query.published = true;
        } else if (published === 'false') {
            query.published = false;
        }

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { excerpt: { $regex: search, $options: 'i' } },
            ];
        }

        const [blogs, total] = await Promise.all([
            Blog.find(query)
                .select('-content')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Blog.countDocuments(query),
        ]);

        return paginatedResponse(blogs, { page, limit, total });
    });
}

// POST - Create new blog
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { title, content, excerpt, coverImage, coverImagePublicId, author, category, tags, published, metaTitle, metaDescription } = body;

        // Validate required fields
        if (!title || !content) {
            return errorResponse('Judul dan konten harus diisi', 400);
        }

        await dbConnect();

        // Generate unique slug
        const slug = generateSlug(title) + '-' + Date.now().toString(36);

        const blog = await Blog.create({
            title,
            slug,
            content,
            excerpt,
            coverImage,
            coverImagePublicId,
            author: author || 'Admin Sekolah',
            category: category || 'berita',
            tags: tags || [],
            published: published || false,
            metaTitle,
            metaDescription,
            publishedAt: published ? new Date() : undefined,
        });

        return successResponse(blog, 'Blog berhasil dibuat', 201);
    });
}
