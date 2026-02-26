import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Gallery from '@/models/Gallery';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List all gallery items (admin)
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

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
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Gallery.countDocuments(query),
        ]);

        return paginatedResponse(gallery, { page, limit, total });
    });
}

// POST - Create new gallery item
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { title, imageUrl, publicId, thumbnailUrl, category, description, tags, date, featured } = body;

        // Validate required fields
        if (!imageUrl || !publicId) {
            return errorResponse('URL gambar dan public ID harus diisi', 400);
        }

        await dbConnect();

        const galleryItem = await Gallery.create({
            title,
            imageUrl,
            publicId,
            thumbnailUrl,
            category: category || 'event',
            description,
            tags: tags || [],
            date,
            featured: featured || false,
        });

        return successResponse(galleryItem, 'Gambar berhasil ditambahkan', 201);
    });
}
