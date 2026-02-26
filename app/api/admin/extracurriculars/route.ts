import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Extracurricular from '@/models/Extracurricular';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';
import { generateSlug } from '@/lib/utils';

// GET - List all extracurriculars (admin)
export async function GET(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const { searchParams } = new URL(request.url);
        const { page, limit, skip } = getPaginationParams(searchParams);
        const isActive = searchParams.get('isActive');
        const search = searchParams.get('search');

        await dbConnect();

        // Build query
        const query: Record<string, unknown> = {};

        if (isActive === 'true') {
            query.isActive = true;
        } else if (isActive === 'false') {
            query.isActive = false;
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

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

// POST - Create new extracurricular
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { name, description, longDescription, coach, schedule, location, photo, photoPublicId, requirements, achievements } = body;

        // Validate required fields
        if (!name) {
            return errorResponse('Nama harus diisi', 400);
        }

        await dbConnect();

        // Generate slug
        const slug = generateSlug(name);

        // Check if slug already exists
        const existingEkskul = await Extracurricular.findOne({ slug });
        if (existingEkskul) {
            return errorResponse('Ekstrakurikuler dengan nama ini sudah ada', 400);
        }

        const extracurricular = await Extracurricular.create({
            name,
            slug,
            description,
            longDescription,
            coach,
            schedule,
            location,
            photo,
            photoPublicId,
            isActive: true,
            requirements: requirements || [],
            achievements: achievements || [],
        });

        return successResponse(extracurricular, 'Ekstrakurikuler berhasil ditambahkan', 201);
    });
}
