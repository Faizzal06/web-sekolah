import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, paginatedResponse, handleApiError, getPaginationParams } from '@/lib/api';

// GET - List all teachers (admin)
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
                { nip: { $regex: search, $options: 'i' } },
                { position: { $regex: search, $options: 'i' } },
            ];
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

// POST - Create new teacher
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { name, nip, position, subject, photo, photoPublicId, bio, education, email, phone, order } = body;

        // Validate required fields
        if (!name || !position) {
            return errorResponse('Nama dan jabatan harus diisi', 400);
        }

        await dbConnect();

        // Check if NIP already exists
        if (nip) {
            const existingTeacher = await Teacher.findOne({ nip });
            if (existingTeacher) {
                return errorResponse('NIP sudah terdaftar', 400);
            }
        }

        const teacher = await Teacher.create({
            name,
            nip,
            position,
            subject,
            photo,
            photoPublicId,
            bio,
            education,
            email,
            phone,
            order: order || 0,
            isActive: true,
        });

        return successResponse(teacher, 'Guru berhasil ditambahkan', 201);
    });
}
