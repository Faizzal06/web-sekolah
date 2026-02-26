import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Teacher from '@/models/Teacher';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';
import { deleteImage } from '@/lib/cloudinary';

// GET - Get teacher by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const teacher = await Teacher.findById(id);

        if (!teacher) {
            return errorResponse('Guru tidak ditemukan', 404);
        }

        return successResponse(teacher);
    });
}

// PUT - Update teacher
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;
        const body = await request.json();

        await dbConnect();

        const teacher = await Teacher.findById(id);

        if (!teacher) {
            return errorResponse('Guru tidak ditemukan', 404);
        }

        // If photo changed, delete old one from Cloudinary
        if (body.photoPublicId && teacher.photoPublicId && body.photoPublicId !== teacher.photoPublicId) {
            await deleteImage(teacher.photoPublicId);
        }

        // Check if NIP already exists (if changed)
        if (body.nip && body.nip !== teacher.nip) {
            const existingTeacher = await Teacher.findOne({ nip: body.nip, _id: { $ne: id } });
            if (existingTeacher) {
                return errorResponse('NIP sudah terdaftar', 400);
            }
        }

        const updatedTeacher = await Teacher.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return successResponse(updatedTeacher, 'Guru berhasil diperbarui');
    });
}

// DELETE - Delete teacher
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const teacher = await Teacher.findById(id);

        if (!teacher) {
            return errorResponse('Guru tidak ditemukan', 404);
        }

        // Delete photo from Cloudinary
        if (teacher.photoPublicId) {
            await deleteImage(teacher.photoPublicId);
        }

        await Teacher.findByIdAndDelete(id);

        return successResponse(null, 'Guru berhasil dihapus');
    });
}
