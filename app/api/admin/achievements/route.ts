import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Achievement from '@/models/Achievement';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List all achievements (admin)
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const category = searchParams.get('category');
        const level = searchParams.get('level');
        const featured = searchParams.get('featured');
        const search = searchParams.get('search');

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

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { studentName: { $regex: search, $options: 'i' } },
            ];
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

// POST - Create new achievement
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { title, description, studentName, studentClass, level, category, date, photo, photoPublicId, certificateUrl, featured } = body;

        // Validate required fields
        if (!title) {
            return errorResponse('Judul prestasi harus diisi', 400);
        }

        await dbConnect();

        const achievement = await Achievement.create({
            title,
            description,
            studentName,
            studentClass,
            level: level || 'school',
            category: category || 'academic',
            date,
            photo,
            photoPublicId,
            certificateUrl,
            featured: featured || false,
        });

        return successResponse(achievement, 'Prestasi berhasil ditambahkan', 201);
    });
}
