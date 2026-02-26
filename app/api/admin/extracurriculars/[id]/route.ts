import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Extracurricular from '@/models/Extracurricular';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';
import { deleteImage } from '@/lib/cloudinary';

// GET - Get extracurricular by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const extracurricular = await Extracurricular.findById(id);

        if (!extracurricular) {
            return errorResponse('Ekstrakurikuler tidak ditemukan', 404);
        }

        return successResponse(extracurricular);
    });
}

// PUT - Update extracurricular
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;
        const body = await request.json();

        await dbConnect();

        const extracurricular = await Extracurricular.findById(id);

        if (!extracurricular) {
            return errorResponse('Ekstrakurikuler tidak ditemukan', 404);
        }

        // If photo changed, delete old one from Cloudinary
        if (body.photoPublicId && extracurricular.photoPublicId && body.photoPublicId !== extracurricular.photoPublicId) {
            await deleteImage(extracurricular.photoPublicId);
        }

        const updatedExtracurricular = await Extracurricular.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return successResponse(updatedExtracurricular, 'Ekstrakurikuler berhasil diperbarui');
    });
}

// DELETE - Delete extracurricular
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const extracurricular = await Extracurricular.findById(id);

        if (!extracurricular) {
            return errorResponse('Ekstrakurikuler tidak ditemukan', 404);
        }

        // Delete photo from Cloudinary
        if (extracurricular.photoPublicId) {
            await deleteImage(extracurricular.photoPublicId);
        }

        await Extracurricular.findByIdAndDelete(id);

        return successResponse(null, 'Ekstrakurikuler berhasil dihapus');
    });
}
