import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Extracurricular from '@/models/Extracurricular';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

// GET - Get extracurricular by slug
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    return handleApiError(async () => {
        const { slug } = await params;

        await dbConnect();

        const extracurricular = await Extracurricular.findOne({ slug, isActive: true });

        if (!extracurricular) {
            return errorResponse('Ekstrakurikuler tidak ditemukan', 404);
        }

        return successResponse(extracurricular);
    });
}
