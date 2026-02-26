import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { uploadImage, uploadImageWithThumbnail, deleteImage } from '@/lib/cloudinary';
import { successResponse, errorResponse, handleApiError } from '@/lib/api';

// POST - Upload image to Cloudinary
export async function POST(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { image, folder, withThumbnail } = body;

        // Validate input
        if (!image) {
            return errorResponse('Gambar harus disertakan', 400);
        }

        // Check if image is base64 or URL
        if (!image.startsWith('data:image') && !image.startsWith('http')) {
            return errorResponse('Format gambar tidak valid', 400);
        }

        if (withThumbnail) {
            const result = await uploadImageWithThumbnail(image, folder || 'school-website');
            return successResponse({
                url: result.main.secure_url,
                publicId: result.main.public_id,
                thumbnailUrl: result.thumbnail,
                width: result.main.width,
                height: result.main.height,
            }, 'Gambar berhasil diunggah');
        } else {
            const result = await uploadImage(image, folder || 'school-website');
            return successResponse({
                url: result.secure_url,
                publicId: result.public_id,
                width: result.width,
                height: result.height,
            }, 'Gambar berhasil diunggah');
        }
    });
}

// DELETE - Delete image from Cloudinary
export async function DELETE(request: NextRequest) {
    return handleApiError(async () => {
        await requireAuth();

        const body = await request.json();
        const { publicId } = body;

        // Validate input
        if (!publicId) {
            return errorResponse('Public ID harus disertakan', 400);
        }

        const success = await deleteImage(publicId);

        if (!success) {
            return errorResponse('Gagal menghapus gambar', 500);
        }

        return successResponse(null, 'Gambar berhasil dihapus');
    });
}
