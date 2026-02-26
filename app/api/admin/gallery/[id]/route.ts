import { NextRequest } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Gallery from '@/models/Gallery';
import { requireAuth } from '@/lib/auth';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';
import { deleteImage } from '@/lib/cloudinary';

// GET - Get gallery item by ID
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const galleryItem = await Gallery.findById(id);

        if (!galleryItem) {
            return errorResponse('Gambar tidak ditemukan', 404);
        }

        return successResponse(galleryItem);
    });
}

// PUT - Update gallery item
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;
        const body = await request.json();

        await dbConnect();

        const galleryItem = await Gallery.findById(id);

        if (!galleryItem) {
            return errorResponse('Gambar tidak ditemukan', 404);
        }

        // If image changed, delete old one from Cloudinary
        if (body.publicId && galleryItem.publicId && body.publicId !== galleryItem.publicId) {
            await deleteImage(galleryItem.publicId);
        }

        const updatedGalleryItem = await Gallery.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return successResponse(updatedGalleryItem, 'Gambar berhasil diperbarui');
    });
}

// DELETE - Delete gallery item
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    return handleApiError(async () => {
        await requireAuth();
        const { id } = await params;

        await dbConnect();

        const galleryItem = await Gallery.findById(id);

        if (!galleryItem) {
            return errorResponse('Gambar tidak ditemukan', 404);
        }

        // Delete image from Cloudinary
        await deleteImage(galleryItem.publicId);

        await Gallery.findByIdAndDelete(id);

        return successResponse(null, 'Gambar berhasil dihapus');
    });
}
