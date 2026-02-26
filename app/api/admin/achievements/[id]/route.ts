import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Achievement from '@/models/Achievement';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';
import { deleteImage } from '@/lib/cloudinary';

// GET - Get achievement by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const achievement = await Achievement.findById(id);

        if (!achievement) {
            return errorResponse('Prestasi tidak ditemukan', 404);
        }

        return successResponse(achievement);
    });
}

// PUT - Update achievement
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;
        const body = await request.json();

        await dbConnect();

        const achievement = await Achievement.findById(id);

        if (!achievement) {
            return errorResponse('Prestasi tidak ditemukan', 404);
        }

        // If photo changed, delete old one from Cloudinary
        if (body.photoPublicId && achievement.photoPublicId && body.photoPublicId !== achievement.photoPublicId) {
            await deleteImage(achievement.photoPublicId);
        }

        const updatedAchievement = await Achievement.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return successResponse(updatedAchievement, 'Prestasi berhasil diperbarui');
    });
}

// DELETE - Delete achievement
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const achievement = await Achievement.findById(id);

        if (!achievement) {
            return errorResponse('Prestasi tidak ditemukan', 404);
        }

        // Delete photo from Cloudinary
        if (achievement.photoPublicId) {
            await deleteImage(achievement.photoPublicId);
        }

        await Achievement.findByIdAndDelete(id);

        return successResponse(null, 'Prestasi berhasil dihapus');
    });
}
